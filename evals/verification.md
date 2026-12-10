# Verification on 2026-12-09

The checkout checks ran on macOS using a disposable Codex profile and the local dsstack marketplace. Each prompt named the installed skill. The Codex event logs show successful reads from the installed plugin cache. This tests explicit invocation. Automatic skill selection and behavior on other models were outside these runs.

| Client | Local installation and discovery | Model execution |
| --- | --- | --- |
| Codex CLI 0.175.0 | Installed `dsstack@dsstack`. The app server listed all 17 skills as enabled. Reinstallation refreshed the cached files. | Exercised `lint`, `design`, and delegated validation via `design-mode` in fresh project sessions. |
| Claude Code 2.1.337 | The local plugin validator passed. Registered the local marketplace and installed version 0.1.0. The actual client initialization event included all 17 namespaced skills. | Invocation stopped with `no_credential`. No model response. |
| Cursor CLI 2026.12.04-3564be9 | The portable manifest passed the Agent Plugins 1.0.0 schema. Copied the plugin tree into an isolated local plugins directory. The CLI also accepts the checkout via `--plugin-dir`. | Authentication stopped the client before skill discovery. Model behavior and editor loading remain unverified. |

The final 0.1.0 installation repeated the broken-binding case with an English prompt and a project preference for Korean reports. The agent read `.dsstack/settings.md` and the validation contract in the installed 0.1.0 cache, then reported the broken binding in Korean. The installed lint and design instructions matched those used for the earlier behavior runs byte-for-byte.

In a separate 0.1.0 run, the optional project settings requested one lint worker with the session model and low reasoning effort. The parent recorded a spawn call for `checkout_lint`; the host recorded a distinct child thread with the same model as the parent and effort `low`.

The Claude public directory submission profile requires license information. This checkout supplies local marketplace installation; no public directory submission was attempted.

## Observed design decisions

| Input to the installed Codex skill | Observed result | Independent check |
| --- | --- | --- |
| Destination button uses a literal color equal to the approved token value | Lint held acceptance, identified the hard-coded fill, and passed the radius and default appearance. | Read the CSS difference. Chromium produced byte-identical 390 × 300 PNGs. Both HTML files retained their original hashes after lint. |
| Destination button uses the approved binding again | Lint accepted the transfer for the specified default state. | Both exports and their captures matched byte-for-byte. |
| Only captures and the approved rule are supplied | Lint held acceptance. It passed default appearance and marked both semantic bindings unverified. | Repeated in a separate project containing only two PNG files and the rule. |
| Create a checkout page with an approved button library | Design generated HTML linked to the existing stylesheet and used its primary action class. The model disclosed that its own browser launch failed. | A separate Playwright run found the visible button and verified that its computed fill and radius both followed live substitutions of the semantic tokens. The library hash was unchanged. |
| Explore a checkout card without an approved design system | Design created HTML with a total and one primary action. It labeled the result provisional and disclosed missing render evidence. | A separate Chromium run rendered the page at 320 px width without horizontal overflow. The button opened the local preview and Escape closed it. System conformance remains unverified. |

The HTML workflow and the independent browser readings establish behavior for these fixtures. No live Figma or Paper transfer was performed. The seven broader scenario briefs are included for environments with those capabilities. A Markdown completion contract relies on the host agent to follow it.

[Reproduce the checkout cases](checkout/README.md) · [Additional tool and workflow scenarios](../skills/sanbal-eval/cases.md)
