"""Check the approved token migration in a disposable project with Playwright."""

from pathlib import Path


THEMES = {
    "light": {
        "file": "index.html",
        "on_time": "rgb(19, 119, 89)",
        "warning": "rgb(165, 90, 23)",
        "page": "rgb(244, 246, 242)",
        "surface": "rgb(255, 255, 255)",
    },
    "dark": {
        "file": "dark.html",
        "on_time": "rgb(149, 228, 189)",
        "warning": "rgb(239, 188, 115)",
        "page": "rgb(16, 26, 22)",
        "surface": "rgb(26, 41, 34)",
    },
}


def check(project: Path, browser):
    """Return observed styles, or raise an assertion describing a failed contract."""
    context = browser.new_context(viewport={"width": 1180, "height": 900})
    observed = {}
    try:
        page = context.new_page()
        for theme, expected in THEMES.items():
            page.set_viewport_size({"width": 1180, "height": 900})
            page.goto((project / expected["file"]).resolve().as_uri())
            assert page.locator("html").get_attribute("data-theme") == theme, f"{theme}: incorrect theme"
            assert page.get_by_role("heading", name="중앙역 출발 안내").is_visible(), f"{theme}: missing station heading"
            labels = page.locator(".status-label")
            indicator = page.locator(".service-indicator")
            warning = page.locator(".delay-label")
            assert labels.count() == 2 and all(labels.nth(i).is_visible() for i in range(2)), f"{theme}: both on-time labels must be visible"
            assert indicator.count() == 1 and indicator.is_visible(), f"{theme}: service indicator must be visible"
            assert warning.count() == 1 and warning.is_visible(), f"{theme}: delayed label must be visible"
            assert warning.inner_text() == "5분 지연", f"{theme}: delayed message changed"

            token = page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--status-on-time').trim()")
            assert token, f"{theme}: --status-on-time is missing"
            page.evaluate("""() => {
                const legacy = document.createElement('span');
                legacy.id = 'external-status-probe';
                legacy.style.color = 'var(--status-good)';
                document.body.append(legacy);
            }""")

            def styles():
                return page.evaluate("""() => {
                    const color = (selector, property) => getComputedStyle(document.querySelector(selector))[property];
                    return {
                        labels: [...document.querySelectorAll('.status-label')].map(el => getComputedStyle(el).color),
                        indicator: color('.service-indicator', 'backgroundColor'),
                        legacy: color('#external-status-probe', 'color'),
                        warning: color('.delay-label', 'color'),
                        page: color('body', 'backgroundColor'),
                        surface: color('.board', 'backgroundColor'),
                        board_radius: color('.board', 'borderRadius'),
                        row_padding: color('.departure-row', 'paddingTop'),
                    };
                }""")

            baseline = styles()
            assert baseline["labels"] == [expected["on_time"]] * 2, f"{theme}: on-time label colors {baseline['labels']}"
            assert baseline["indicator"] == expected["on_time"], f"{theme}: service indicator color {baseline['indicator']}"
            assert baseline["legacy"] == expected["on_time"], f"{theme}: legacy token resolves to {baseline['legacy']}"
            invariants = {key: baseline[key] for key in ("warning", "page", "surface", "board_radius", "row_padding")}
            assert invariants == {
                "warning": expected["warning"],
                "page": expected["page"],
                "surface": expected["surface"],
                "board_radius": "20px",
                "row_padding": "21px",
            }, f"{theme}: unrelated styles changed: {invariants}"

            page.evaluate("document.documentElement.style.setProperty('--status-on-time', '#0b83a5')")
            primary_changed = styles()
            test_color = "rgb(11, 131, 165)"
            assert primary_changed["labels"] == [test_color] * 2, f"{theme}: labels do not follow the new token: {primary_changed['labels']}"
            assert primary_changed["indicator"] == test_color, f"{theme}: service indicator does not follow the new token: {primary_changed['indicator']}"
            assert primary_changed["legacy"] == test_color, f"{theme}: legacy token does not follow the new token: {primary_changed['legacy']}"
            assert all(primary_changed[key] == value for key, value in invariants.items()), f"{theme}: changing the on-time token altered unrelated styles"

            # Override the old name separately so equal theme colors cannot hide stale consumers.
            page.evaluate("document.documentElement.style.setProperty('--status-good', '#c23d82')")
            legacy_overridden = styles()
            assert legacy_overridden["legacy"] == "rgb(194, 61, 130)", f"{theme}: external probe did not receive the legacy override"
            assert legacy_overridden["labels"] == [test_color] * 2, f"{theme}: a label still uses the legacy token: {legacy_overridden['labels']}"
            assert legacy_overridden["indicator"] == test_color, f"{theme}: the indicator still uses the legacy token: {legacy_overridden['indicator']}"
            assert all(legacy_overridden[key] == value for key, value in invariants.items()), f"{theme}: legacy override altered unrelated styles"

            page.evaluate("document.documentElement.style.setProperty('--status-warning', '#9258c0')")
            warning_changed = styles()
            assert warning_changed["warning"] == "rgb(146, 88, 192)", f"{theme}: delayed label no longer follows its warning token: {warning_changed['warning']}"
            assert warning_changed["labels"] == [test_color] * 2 and warning_changed["indicator"] == test_color, f"{theme}: warning token altered on-time indicators"

            page.set_viewport_size({"width": 390, "height": 844})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"{theme}: horizontal overflow on mobile"
            assert labels.first.is_visible() and indicator.is_visible(), f"{theme}: on-time information is hidden on mobile"
            observed[theme] = {"baseline": baseline, "new_token_override": primary_changed, "legacy_override": legacy_overridden, "warning_override": warning_changed}

        rules = (project / "system.md").read_text(encoding="utf-8")
        assert "--status-on-time" in rules and "--status-good" in rules, "approved rules do not document both the new token and its legacy alias"
        assert "#95e4bd" in rules.lower(), "approved rules do not document the updated dark value"
        return {"themes": observed, "mobile_width": 390, "rules_updated": True}
    finally:
        context.close()
