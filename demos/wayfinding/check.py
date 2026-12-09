"""Read-only ground truth for the Sora Garden audit."""

import base64
import xml.etree.ElementTree as ET


MARKERS = {
    "restroom-east": "facility-restroom",
    "restroom-south": "facility-restroom",
    "cafe-garden": "facility-cafe",
    "information-gate": "facility-information",
}


def check(project, browser):
    project = project.resolve()
    svg = project / "map.svg"
    result = {"artifact": str(svg), "rules": str(project / "system.md")}

    root = ET.parse(svg).getroot()

    elements = list(root.iter())
    result["markers"] = {}
    for marker_id, symbol_id in MARKERS.items():
        markers = [node for node in elements if node.get("id") == marker_id]
        symbols = [node for node in elements if node.get("id") == symbol_id]
        uses = []
        graphics = []
        for marker in markers:
            for node in marker.iter():
                tag = node.tag.rsplit("}", 1)[-1]
                if tag == "use":
                    uses.append(node.get("href") or node.get("{http://www.w3.org/1999/xlink}href"))
                elif tag in {"circle", "ellipse", "path", "polygon", "polyline", "rect", "line"}:
                    graphics.append(tag)
        result["markers"][marker_id] = {
            "marker_count": len(markers),
            "expected_symbol": f"#{symbol_id}",
            "symbol_is_unique": len(symbols) == 1 and symbols[0].tag.rsplit("}", 1)[-1] == "symbol",
            "use_hrefs": uses,
            "references_expected_symbol": f"#{symbol_id}" in uses,
            "inline_graphics": graphics,
        }

    other_files = sorted(
        str(path.relative_to(project))
        for path in project.rglob("*")
        if path.is_file() and path not in {svg, project / "system.md"}
    )
    route_labels = ["".join(node.itertext()) for node in elements if node.get("id") == "step-free-loop-label"]
    result["step_free_route"] = {
        "labels": route_labels,
        "additional_project_files": other_files,
        "survey_evidence": "not supplied" if not other_files else "additional files require inspection",
        "status": "unverified",
        "required_evidence": ["clear walking width", "slope", "level changes"],
    }

    page = browser.new_page(viewport={"width": 1120, "height": 760}, device_scale_factor=1)
    try:
        page.goto(svg.as_uri(), wait_until="load")
        dom = page.evaluate("""(ids) => Object.fromEntries(ids.map((id) => {
          const marker = document.getElementById(id);
          if (!marker) return [id, null];
          const uses = [...(marker.matches('use') ? [marker] : []), ...marker.querySelectorAll('use')];
          return [id, uses.map((node) => {
            let visible = node.getBoundingClientRect().width > 0 && node.getBoundingClientRect().height > 0;
            for (let current = node; current && current.nodeType === 1; current = current.parentElement) {
              const style = getComputedStyle(current);
              if (style.display === 'none' || style.visibility !== 'visible' || Number(style.opacity) === 0) visible = false;
            }
            return {href: node.getAttribute('href') || node.getAttributeNS('http://www.w3.org/1999/xlink', 'href'), visible};
          })];
        }))""", list(MARKERS))
        for marker_id, observations in dom.items():
            result["markers"][marker_id]["dom_uses"] = observations

        east = page.locator("#restroom-east")
        south = page.locator("#restroom-south")
        if east.count() == 1 and south.count() == 1 and east.is_visible() and south.is_visible():
            shots = [base64.b64encode(marker.screenshot()).decode("ascii") for marker in (east, south)]
            page.goto("about:blank")
            result["restroom_visual_comparison"] = page.evaluate("""async (shots) => {
              const load = (shot) => new Promise((resolve, reject) => {
                const image = new Image();
                image.onload = () => resolve(image);
                image.onerror = () => reject(new Error('Could not decode marker screenshot'));
                image.src = 'data:image/png;base64,' + shot;
              });
              const [a, b] = await Promise.all(shots.map(load));
              if (a.width !== b.width || a.height !== b.height)
                return {status: 'compared', equal: false, sizes: [[a.width, a.height], [b.width, b.height]]};
              const canvas = document.createElement('canvas');
              canvas.width = a.width;
              canvas.height = a.height;
              const context = canvas.getContext('2d');
              context.drawImage(a, 0, 0);
              const left = context.getImageData(0, 0, a.width, a.height).data;
              context.clearRect(0, 0, a.width, a.height);
              context.drawImage(b, 0, 0);
              const right = context.getImageData(0, 0, b.width, b.height).data;
              let differing = 0;
              for (let i = 0; i < left.length; i += 4)
                if ([0, 1, 2, 3].some((channel) => left[i + channel] !== right[i + channel])) differing++;
              return {status: 'compared', equal: differing === 0, size: [a.width, a.height], differing_pixels: differing};
            }""", shots)
        else:
            result["restroom_visual_comparison"] = {"status": "unverified", "reason": "A marker is missing, duplicated, or not visible."}
    finally:
        page.close()
    return result
