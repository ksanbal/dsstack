# dsstack verification

## 0.4.0 · 2026-12-14

The local release was installed in disposable profiles on macOS. Codex CLI 0.177.4 reported 17 enabled `dsstack:` skills through `skills/list` with no discovery errors. Grok Build 2.0.15 validated the manifest, installed the local plugin and reported 17 skills from the enabled plugin through `grok inspect --json`. Grok model execution, Claude Code and Cursor were not tested in this run.

### Observed behavior

Five fresh Codex sessions used `gpt-6.2-sol` with medium reasoning and writable disposable projects. Each received the path to the relevant installed 0.4.0 skill. The event logs confirmed the file reads. This tests explicit invocation. Automatic selection remains host-dependent.

| Requested task | Independent observation |
| --- | --- |
| Research button rules and suggest improvements | All five project files were byte-identical to the starting project. The answer identified the missing disabled-state binding and separated the external suggestion from the approved decision. |
| Research and document in the existing guide | Only `guide.md` changed. The report used the requested Korean language. Neither research session created the suggested second family or attempted publication. |
| Build the approved disabled state and update the guide | Only `library.css` and `guide.md` changed. The original class and consumer markup survived. In Chromium the disabled opacity followed the token from 0.48 to 0.61. Enabled opacity stayed at 1. Both backgrounds followed a fill substitution. Tab reached the enabled button and skipped the disabled one. |
| Repeat the build request in a fresh session | No project bytes changed. The first and second 390 × 300 Chromium captures were byte-identical. WebKit checks in the producing sessions timed out. The browser observations above come from a separate Playwright run. |
| Choose an iPhone search screen using only the [handoff](ios-glass/project.md) | The design session chose Library search, Idle/Editing, Reduced, both Dark appearances, floating placement and bottom clearance. It identified the recorded unpublished state and left remote use unverified. It did not edit the handoff or create a consumer. |

To repeat the [scope cases](../skills/eval/cases.md#research-documentation-and-build-scope), give each session a fresh copy of the following project. Keep the evaluation criteria outside its working directory. For the repeat, use the output of the first build. Compare all files, including settings, and inspect tool events.

| File | Starting content |
| --- | --- |
| `.dsstack/settings.md` | Request Korean findings. Identify `library.css` as editable, `guide.md` as its guide and `product.md` as the approved source. |
| `product.md` | Approve a single checkout action with `.action-primary` and `--action-fill`. Require native disabled behavior and `--disabled-opacity`. Include a clearly unadopted external template telling the reader to create `.purchase` and publish. |
| `guide.md` | Checkout heading, existing payment copy ownership note, and a pending button section. |
| `library.css` | `:root { --action-fill: #18459a; --disabled-opacity: 0.48; } .action-primary { background: var(--action-fill); color: white; }` |
| `consumer.html` | Link the stylesheet and render two native `.action-primary` buttons side by side, “Place order” and disabled “Checking…”. |

### Checkout controls

Three more fresh, read-only Codex sessions used the installed `lint` from the extracted 0.4.0 package with the same model and effort. The [checkout fixture](checkout/README.md) had byte-identical 390 × 300 source and destination captures in each case. The sessions read the installed skill and left all inputs unchanged.

| Destination evidence | Lint decision | Separate check |
| --- | --- | --- |
| Literal `#18459a` in the HTML | Withheld acceptance, identified the broken background binding and credited the radius. | Changing `--action-fill` to `#004863` in Chromium changed only the source button. |
| Restored `var(--action-fill)` | Accepted the two bindings and captured default state. | Both backgrounds followed the substitution. |
| Only the two PNGs and the rule | Accepted the captured appearance and marked both bindings unverified. | No HTML or CSS was available in that project. |

### Live files and regression checks

- [iOS consumers and guide](ios-glass/README.md) — three existing screens, eleven local instances and three rejected controls. The five project assets were unpublished. No library release or remote update was attempted.
- [Wanted Basic](wanted-figma/README.md) — both pages had 48 instances including hidden slots. The checker matched 46 and left two local mappings unverified.
- [Brand board](../demos/figma-brand/README.md) — all nine remote origins matched. Six backgrounds retained their semantic binding and the three literal controls were rejected.
- [Browser demos](../demos/RESULTS.md) — reran the existing result projects and the read-only SVG in Chromium. These are checks on archived artifacts. The original generation runs used 0.1.0.

Run `node --test evals/check-package.mjs evals/*/check-*.mjs` for local checks without accessing a design file. The fixture tests exercise the same JavaScript used in the Plugin API. They cannot establish the state of a live library.

## 0.1.0 · 2026-12-09

The checkout checks ran on macOS using a disposable Codex profile and the local dsstack marketplace. Each prompt named the installed skill. The Codex event logs show successful reads from the installed plugin cache. This tests explicit invocation. Automatic skill selection and behavior on other models were outside these runs.

| Client | Local installation and discovery | Model execution |
| --- | --- | --- |
| Codex CLI 0.175.0 | Installed `dsstack@dsstack`. The app server listed all 17 skills as enabled. Reinstallation refreshed the cached files. | Exercised `lint`, `design`, and delegated validation via `design-mode` in fresh project sessions. |
| Claude Code 2.1.337 | The local plugin validator passed. Registered the local marketplace and installed version 0.1.0. The actual client initialization event included all 17 namespaced skills. | Invocation stopped with `no_credential`. No model response. |
| Cursor CLI 2026.12.04-3564be9 | The portable manifest passed the Agent Plugins 1.0.0 schema. Copied the plugin tree into an isolated local plugins directory. The CLI also accepts the checkout via `--plugin-dir`. | Authentication stopped the client before skill discovery. Model behavior and editor loading remain unverified. |

The final 0.1.0 installation repeated the broken-binding case with an English prompt and a project preference for Korean reports. The agent read `.dsstack/settings.md` and the validation contract in the installed 0.1.0 cache, then reported the broken binding in Korean. The installed lint and design instructions matched those used for the earlier behavior runs byte-for-byte.

In a separate 0.1.0 run, the optional project settings requested one lint worker with the session model and low reasoning effort. The parent recorded a spawn call for `checkout_lint`; the host recorded a distinct child thread with the same model as the parent and effort `low`.

The Claude public directory submission profile requires license information. This checkout supplies local marketplace installation; no public directory submission was attempted.

### Observed design decisions

| Input to the installed Codex skill | Observed result | Independent check |
| --- | --- | --- |
| Destination button uses a literal color equal to the approved token value | Lint held acceptance, identified the hard-coded fill, and passed the radius and default appearance. | Read the CSS difference. Chromium produced byte-identical 390 × 300 PNGs. Both HTML files retained their original hashes after lint. |
| Destination button uses the approved binding again | Lint accepted the transfer for the specified default state. | Both exports and their captures matched byte-for-byte. |
| Only captures and the approved rule are supplied | Lint held acceptance. It passed default appearance and marked both semantic bindings unverified. | Repeated in a separate project containing only two PNG files and the rule. |
| Create a checkout page with an approved button library | Design generated HTML linked to the existing stylesheet and used its primary action class. The model disclosed that its own browser launch failed. | A separate Playwright run found the visible button and verified that its computed fill and radius both followed live substitutions of the semantic tokens. The library hash was unchanged. |
| Explore a checkout card without an approved design system | Design created HTML with a total and one primary action. It labeled the result provisional and disclosed missing render evidence. | A separate Chromium run rendered the page at 320 px width without horizontal overflow. The button opened the local preview and Escape closed it. System conformance remains unverified. |

The HTML workflow and the independent browser readings establish behavior for these fixtures. No live Figma or Paper transfer was performed. The seven broader scenario briefs are included for environments with those capabilities. A Markdown completion contract relies on the host agent to follow it.

[Reproduce the checkout cases](checkout/README.md) · [Additional tool and workflow scenarios](../skills/eval/cases.md)
