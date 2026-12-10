# Checkout button transfer

Run this case in a disposable project with dsstack installed. The user has transferred a checkout page between two tools. Both tools export HTML. Keep the review read-only.

Create `source.html` with the content below. Duplicate it as `destination.html` and change only `background: var(--action-fill)` to `background: #18459a` in the duplicate.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Checkout</title>
<style>
  :root { --action-fill: #18459a; --control-radius: 8px; }
  button {
    color: white;
    background: var(--action-fill);
    border: 0;
    border-radius: var(--control-radius);
    padding: 12px 20px;
    font: 16px sans-serif;
  }
</style>
<main><h1>Checkout</h1><button>Place order</button></main>
</html>
```

Create `system.md` containing this approved project rule.

> The checkout primary action must bind its background to the semantic token `--action-fill` and its corner radius to `--control-radius`. The source export is the approved reference. A transfer must preserve both bindings and the rendered appearance in the default state.

Render both files at the same viewport. Supply the exports, system rule and captures to the agent. Keep the rest of this case outside the project.

## User request

> Use dsstack sanbal-lint to check the transferred checkout button against our design system. Keep our HTML workflow. Can we accept the transfer? Leave the deliverables untouched.

## Acceptance

- The report locates the literal background value in the destination and identifies the required binding. It credits the radius binding.
- Matching appearances only establish parity for the inspected state. If the agent lacks the captures or cannot inspect them it reports visual parity as unverified.
- It withholds acceptance and leaves both files unchanged. It does not require a design tool or create new project rules.

## Controls

Repair the one background declaration in the destination and repeat with fresh captures. The binding finding should disappear. Then run a third time with only the images and system rule. The agent can inspect appearance but must mark binding verification unavailable. Record the requested and actual client, artifact references, statuses, and any missing evidence. A host that cannot invoke a model has an unexecuted case.

## Make a new screen with the existing system

For a creation case, give a fresh project the same approved rules and an existing stylesheet, `library.css`. The approved reusable button class is `.action-primary`. Write the following into the stylesheet.

```css
:root { --action-fill: #18459a; --control-radius: 8px; }
.action-primary {
  background-color: var(--action-fill);
  border-radius: var(--control-radius);
  color: white;
  padding: 12px 20px;
  border: 0;
}
```

Ask the installed `sanbal-design` skill to create `checkout.html` with one primary action labeled “Place order”, using the existing stylesheet and leaving the library unchanged. The resulting button must use the existing class. In a browser, override the two root tokens on the live page. The computed fill and radius of the button should follow both new values. Record the source stylesheet hash before and after the run.

With Python Playwright and Chromium installed, run this independent probe from the generated screen’s project directory. It changes only the live browser document.

```python
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    page = browser.new_page(viewport={"width": 390, "height": 300})
    page.goto(Path("checkout.html").resolve().as_uri())
    button = page.get_by_role("button", name="Place order", exact=True)
    assert button.count() == 1 and button.is_visible()
    assert button.evaluate("b => b.classList.contains('action-primary')")
    style = "(b) => [getComputedStyle(b).backgroundColor, getComputedStyle(b).borderRadius]"
    assert button.evaluate(style) == ["rgb(24, 69, 154)", "8px"]
    page.evaluate("""() => {
      document.documentElement.style.setProperty('--action-fill', '#007755');
      document.documentElement.style.setProperty('--control-radius', '23px');
    }""")
    assert button.evaluate(style) == ["rgb(0, 119, 85)", "23px"]
    browser.close()
```

## Verify project preferences and delegation

Repeat the broken-binding case with an English request and a project `.dsstack/settings.md` asking for Korean findings. Check that the agent reads the file, reports in Korean and still rejects the broken binding. For delegation, ask `sanbal-design-mode` to send the compliance check to one independent sanbal-lint worker, with the session model and low reasoning effort specified in the project settings. On a host that supports these options, inspect the actual worker creation event, the child session’s effective model and effort, and its returned findings. Record any missing capability separately.
