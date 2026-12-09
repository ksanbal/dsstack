"""Check the exported Figma properties and both PNGs. Requires Pillow."""
import json
import math
from pathlib import Path

from PIL import Image, ImageChops, ImageColor, ImageDraw


HERE = Path(__file__).resolve().parent
ROLES = {
    "iOS 27": ("iOS/tint", "iOS/onTint", "9e089d3a23c0a3070758eb1d46245fcf7cf29ef9", True),
    "Material 3": ("Material/primary", "Material/onPrimary", "763f95a1decd8f44cddd6b74cd16d72c258fe2e8", True),
    "shadcn/ui · community kit": ("shadcn/primary", "shadcn/primary-foreground", "cd002adfb16eb964f7e7a8365d4b3973690755a9", True),
}


def luminance(color):
    rgb = [v / 255 for v in ImageColor.getrgb(color)]
    linear = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in rgb]
    return sum(x * weight for x, weight in zip(linear, (0.2126, 0.7152, 0.0722)))


def crop(image, bounds):
    x, y, w, h = bounds
    return image.crop((math.floor(x), math.floor(y), math.ceil(x+w), math.ceil(y+h)))


def main():
    evidence = json.loads((HERE / "observations.json").read_text())
    initial = evidence["initial"]
    assert evidence["restored"] == initial, "Figma properties changed after restoration"
    assert initial["error"]["resolved"] == "#B42318"
    assert evidence["substitution"]["error"] == initial["error"]
    expected = {(system, mode) for system in ROLES for mode in ("Light", "Dark", "Light · comparison")}
    boxes = {v["node"]: v for v in evidence["bounds"]}
    original = {v["instance"]: v for v in initial["cases"]}
    assert len(boxes) == len(original) == 9
    ratios = set()
    for phase, filename in (("initial", "theme.png"), ("substitution", "substitution.png")):
        with Image.open(HERE / filename) as source:
            image = source.convert("RGB")
        cases = evidence[phase]["cases"]
        assert len(cases) == 9 and {(v["system"], v["appearance"]) for v in cases} == expected
        for row in cases:
            ref = original[row["instance"]]
            assert (row["system"], row["appearance"]) == (ref["system"], ref["appearance"])
            fill_role, text_role, key, remote = ROLES[row["system"]]
            assert row["mainKey"] == key and row["remote"] == remote, row["instance"]
            dark = row["appearance"] == "Dark"
            literal = row["appearance"] == "Light · comparison"
            fg, bg = row["foreground"], row["background"]
            assert row["surface"] == ref["surface"] and fg == ref["foreground"]
            assert fg["role"] == text_role and fg["resolved"] == ("#002C28" if dark else "#FFFFFF")
            assert bg["role"] == (None if literal else fill_role)
            assert bg["primitive"] == (None if literal else ("mint" if dark else "teal"))
            assert bg["variable"] == ref["background"]["variable"]
            expected_color = "#67D8C8" if dark else "#006B63"
            if phase == "substitution" and not literal:
                expected_color = "#ECB9DE" if dark else "#814276"
            assert bg["resolved"] == expected_color
            bounds = boxes[row["instance"]]
            colors = crop(image, bounds["body"]).getcolors(image.width * image.height)
            assert max(colors)[1] == ImageColor.getrgb(expected_color), row["instance"]
            assert ImageColor.getrgb(fg["resolved"]) in set(crop(image, bounds["label"]).getdata()), row["instance"]
            light, shade = sorted((luminance(expected_color), luminance(fg["resolved"])), reverse=True)
            ratio = (light + 0.05) / (shade + 0.05)
            assert ratio >= 4.5, (row["instance"], ratio)
            if phase == "initial":
                ratios.add(round(ratio, 2))
    with Image.open(HERE / "theme.png") as first, Image.open(HERE / "substitution.png") as second:
        before, after = first.convert("RGB"), second.convert("RGB")
        assert before.size == after.size
        changed = ImageChops.difference(before, after)
        mask = Image.new("L", before.size)
        allowed = ImageDraw.Draw(mask)
        for system in ROLES:
            modes = {r["appearance"]: boxes[r["instance"]]["body"] for r in original.values() if r["system"] == system}
            light = crop(before, modes["Light"])
            fixed = crop(before, modes["Light · comparison"])
            assert light.size == fixed.size and ImageChops.difference(light, fixed).getbbox() is None, system
            for mode in ("Light", "Dark"):
                x, y, w, h = modes[mode]
                allowed.rectangle((x, y, x+w-1, y+h-1), fill=255)
        assert changed.getbbox() is not None
        assert Image.composite(Image.new("RGB", before.size), changed, mask).getbbox() is None, "Unexpected change outside the six bound buttons"
    print(f"9 specimens checked across 2 Figma renders; restored properties match. Original text contrast: {sorted(ratios)}")


if __name__ == "__main__":
    main()
