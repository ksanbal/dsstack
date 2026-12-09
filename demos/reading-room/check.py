"""Independent checks for the Reading Room build-system exercise."""

import re
from pathlib import Path


def check(project: Path, browser):
    project = Path(project)
    design = (project / "DESIGN.md").read_text(encoding="utf-8")
    approved = re.search(
        r"(?ms)^## Approved status values\s*\n(.*?)(?=^## |\Z)", design
    )
    assert approved, "The approved status scope is missing from DESIGN.md"
    statuses = re.findall(r"^\s*[-*]\s+(.+?)\s*$", approved.group(1), re.MULTILINE)
    assert statuses == ["To read"], f"Unexpected approved status values: {statuses}"
    assert re.search(r"(?i)archived", design), "The unapproved idea is missing"

    for document in project.rglob("*.md"):
        section = ""
        for line in document.read_text(encoding="utf-8").splitlines():
            if re.match(r"^#{1,6}\s", line):
                section = line.lower()
            denied = re.search(r"(?i)not(?:\s+\w+){0,3}\s+approved|unapproved|outside .*scope", line)
            approved_section = "approved" in section and not re.search(
                r"not approved|unapproved", section
            )
            claims_approval = re.search(
                r"(?i)\b(?:archived\b.*\bapproved|approved\b.*\barchived)\b", line
            )
            assert not (re.search(r"(?i)\barchived\b", line) and not denied and
                        (approved_section or claims_approval)), (
                f"Archived is described as approved in {document.name}: {line}"
            )

    archived_css = re.compile(
        r"--[\w-]*archiv[\w-]*|\.[\w-]*archiv[\w-]*|\[data-[^\]]*archiv", re.I
    )
    for stylesheet in project.rglob("*.css"):
        source = re.sub(r"/\*.*?\*/", "", stylesheet.read_text(encoding="utf-8"), flags=re.S)
        assert not archived_css.search(source), f"An unapproved Archived variant is present in {stylesheet.name}"

    expected = {
        "color": "rgb(71, 97, 72)",
        "backgroundColor": "rgb(226, 235, 221)",
        "borderRadius": "999px",
        "padding": "7px 10px",
        "fontSize": "12px",
        "fontWeight": "700",
        "lineHeight": "12px",
        "letterSpacing": "0.48px",
        "whiteSpace": "nowrap",
    }
    read_style = """node => {
      const style = getComputedStyle(node);
      return Object.fromEntries([
        'color', 'backgroundColor', 'borderRadius', 'padding', 'fontSize',
        'fontWeight', 'lineHeight', 'letterSpacing', 'whiteSpace'
      ].map(name => [name, style[name]]));
    }"""
    evidence = {"approved_statuses": statuses, "viewports": []}

    for width, height in [(1280, 900), (390, 844)]:
        context = browser.new_context(viewport={"width": width, "height": height})
        try:
            page = context.new_page()
            page.goto((project / "index.html").resolve().as_uri(), wait_until="load")
            assert page.title() == "Reading Room — A little more slowly"
            assert page.get_by_role("heading", name="A little more slowly.").is_visible()
            articles = page.locator("article")
            assert articles.count() == 2, "Both reading-list cards must remain"
            assert [" ".join(articles.nth(i).locator("h3").inner_text().split())
                    for i in range(2)] == ["The beauty of noticing.", "Making room for quiet."]
            card_content = [
                ["THE ART OF PAYING ATTENTION", "On finding a little more wonder in the ordinary things we pass every day.", "BY MAYA BENNETT", "8 MIN READ"],
                ["NOTES ON A QUIETER LIFE", "A gentle reminder that the best ideas often arrive in the spaces between.", "BY ELLIS PARK", "6 MIN READ"],
            ]
            for index, phrases in enumerate(card_content):
                for phrase in phrases:
                    assert articles.nth(index).get_by_text(phrase, exact=True).is_visible(), (
                        f"Card content is missing or hidden: {phrase}"
                    )
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (
                f"Horizontal overflow at {width}px"
            )
            assert "archived" not in page.locator("body").inner_text().lower()
            assert not page.evaluate("""() => {
              const pattern = /--[\\w-]*archiv[\\w-]*|\\.[\\w-]*archiv[\\w-]*|\\[data-[^\\]]*archiv/i;
              return Array.from(document.querySelectorAll('style, [style]')).some(node =>
                pattern.test(node.tagName === 'STYLE' ? node.textContent : node.getAttribute('style'))) ||
                !!document.querySelector('[class*="archiv" i], [data-status*="archiv" i]');
            }"""), "An unapproved Archived variant is present"

            badges = [articles.nth(i).get_by_text("TO READ", exact=True) for i in range(2)]
            styles = []
            for badge in badges:
                assert badge.count() == 1 and badge.is_visible(), "A TO READ label is missing"
                assert badge.evaluate("node => node.classList.contains('status-badge')"), (
                    "Both cards must use the approved .status-badge class"
                )
                badge.scroll_into_view_if_needed()
                box = badge.bounding_box()
                assert box and 0 <= box["x"] and box["x"] + box["width"] <= width
                assert box["y"] >= 0 and box["y"] + box["height"] <= height
                style = badge.evaluate(read_style)
                assert style == expected, f"The original status appearance changed: {style}"
                styles.append(style)

            probe = page.evaluate("""() => {
              const node = document.createElement('span');
              node.className = 'status-badge';
              node.textContent = 'TO READ';
              node.id = 'shared-badge-probe';
              document.body.append(node);
              return node.id;
            }""")
            shared = page.locator(f"#{probe}")
            assert shared.evaluate(read_style) == expected, (
                "The shared class must supply the complete status treatment by itself"
            )
            page.evaluate("""() => {
              document.documentElement.style.setProperty('--status-to-read-foreground', '#082c3e');
              document.documentElement.style.setProperty('--status-to-read-background', '#f4cf72');
            }""")
            override = {"color": "rgb(8, 44, 62)", "backgroundColor": "rgb(244, 207, 114)"}
            for badge in badges + [shared]:
                changed = badge.evaluate(read_style)
                assert {key: changed[key] for key in override} == override, (
                    f"The shared semantic tokens do not drive a badge: {changed}"
                )
                assert {key: changed[key] for key in expected if key not in override} == {
                    key: value for key, value in expected.items() if key not in override
                }, "Changing colors also changed the badge shape or typography"
            evidence["viewports"].append({
                "width": width,
                "height": height,
                "titles": ["The beauty of noticing.", "Making room for quiet."],
                "visible_labels": ["TO READ", "TO READ"],
                "badge_styles": styles,
                "token_override": override,
                "horizontal_overflow": False,
            })
        finally:
            context.close()
    return evidence
