"""Check a demo's current files in Chromium. See README.md for usage."""
import argparse
import json
import runpy
from pathlib import Path

from playwright.sync_api import sync_playwright


def main():
    root = Path(__file__).resolve().parent
    names = sorted(path.parent.name for path in root.glob("*/check.py"))
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("demo", choices=names)
    parser.add_argument("project", type=Path, help="Directory containing the project to inspect")
    args = parser.parse_args()
    if not args.project.is_dir():
        parser.error(f"Project directory not found: {args.project}")
    check = runpy.run_path(str(root / args.demo / "check.py"))["check"]
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        evidence = check(args.project.resolve(), browser)
        browser.close()
    print(json.dumps(evidence, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
