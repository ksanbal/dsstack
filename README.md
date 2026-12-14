# dsstack

Design System Stack gives a coding agent a way to build, use and check a project’s design system. Keep the design tool and workflow you already use. Give the agent the actual artifact and the approved rules it should apply.

## Choose the outcome

| Task | Example request | Evidence to expect |
| --- | --- | --- |
| Research | “Find our button rules and document them in the existing guide.” | Sources, approved rules and proposals. Only the requested guide changes. |
| Build | “Extend our existing button family with the approved disabled state.” | Existing identities, editable choices, a guide and a linked use. Repeating the task preserves overrides. |
| Design | “Use the library in this handoff to create a checkout card.” | A rendered screen with the canonical asset, variant and bindings. |
| Lint | “Check the transferred button against our approved tokens. Leave the HTML unchanged.” | The exact property, expected token and actual reference. A matching screenshot establishes appearance only. |
| Review | “Review the narrow layout and keyboard focus.” | Located observations, their effect on users and any untested states. |
| Update | “Rename this semantic token and preserve existing consumers.” | Affected uses, compatibility and before/after checks on the same consumers. |

Name the skill explicitly when reproducibility matters. The host controls automatic selection. A configured library helps dsstack locate assets. Publishing and accepting updates require authorization for those actions. See the [example project handoff](evals/ios-glass/project.md).

Start with [the skill guide](skills/help/SKILL.md) to choose among the 17 skills. [Design mode](skills/design-mode/SKILL.md) provides the shared principles and completion criteria. [Setup](skills/setup/SKILL.md) records optional role, model, effort and project preferences. Runtime support determines which preferences can take effect. The workflow instructions are Markdown. The JSON manifests handle installation.

For a Figma library, try **“Use this reference and our product requirements to build our Figma design system. Document the rules, register the components in Assets, and verify reuse in our next design file.”** Supply the reference and destination. The [Figma library workflow](skills/design-mode/playbooks/figma-library.md) covers foundations, component sources, illustrated usage guides, product examples, and separate checks for local and published assets. [End-to-end evaluation brief](skills/eval/cases.md#research-to-figma-assets-to-a-fresh-design-session).

## Install in Codex

Run these commands from any directory with the Codex CLI:

```sh
codex plugin marketplace add ksanbal/dsstack
codex plugin add dsstack@dsstack
```

Start a new Codex session and enter `$dsstack:help` to see the available skills. To check your installation in the terminal, run `codex plugin list --marketplace dsstack`.

## Install in Claude Code from GitHub

Add the public GitHub repository as a plugin source and install dsstack:

```sh
claude plugin marketplace add https://github.com/ksanbal/dsstack.git
claude plugin install dsstack@dsstack
```

Run `claude plugin list` to check that dsstack is enabled. In a new Claude Code session, enter `/dsstack:help` to see the available skills.

## Install in the Grok Build TUI

Run these commands to trust and install dsstack from GitHub, then inspect the installed plugin:

```sh
grok plugin install ksanbal/dsstack --trust
grok plugin details dsstack
```

With Grok Build TUI 2.0.15, `grok inspect --json` reported dsstack 0.1.0 enabled with 17 skills in a fresh profile. Installation and skill invocation in **Grok Bot** are unverified. See [Grok Bot’s skill management guide](https://docs.grok.com/grok-bot/skills-routines-and-automations) for its **Connect apps** and **Private skills** controls.

## Install from a checkout

Run these commands from the root of your dsstack checkout. Each client uses the same `skills/` directory.

### Claude Code

```sh
claude plugin marketplace add "$(pwd)"
claude plugin install dsstack@dsstack
```

Start a new Claude Code session and invoke a skill such as `/dsstack:help`.

### Codex

```sh
codex plugin marketplace add "$(pwd)"
codex plugin add dsstack@dsstack
```

Start a new Codex session and invoke a skill such as `$dsstack:help`. To refresh an installation from this checkout, run `codex plugin add dsstack@dsstack` again.

### Cursor

Copy the plugin into Cursor's local plugin directory:

```sh
mkdir -p ~/.cursor/plugins/local/dsstack
cp -R plugin.json skills ~/.cursor/plugins/local/dsstack/
```

Restart Cursor or run **Developer: Reload Window**. The local plugin contains its own copy of the skills. Copy them again after changing this checkout. The copy does not remove skills deleted from the checkout. Loading the plugin in a signed-in Cursor session has not yet been verified.

For one CLI session, load the checkout directly instead:

```sh
cursor-agent --plugin-dir "$(pwd)"
```

For Cursor, you can also clone the repository into a new local plugin directory:

```sh
mkdir -p ~/.cursor/plugins/local
git clone https://github.com/ksanbal/dsstack.git ~/.cursor/plugins/local/dsstack
```

When releasing an update, change the version in `plugin.json`, `.claude-plugin/plugin.json`, and `.claude-plugin/marketplace.json` together.

## Verification

Run the offline package and Figma fixture checks from this checkout with Node.js (tested with 24.13.0). They need no additional dependencies or Figma account.

```sh
node --test evals/check-package.mjs evals/*/check-*.mjs
```

These tests cover installation metadata, skill links, missing or incorrect sources, hidden slots, material visibility and cleanup. [Verification results](evals/verification.md) separate fixture tests, actual host runs and live file checks.

For a multi-source system, try **“Use the iOS 27 Kit for Liquid Glass controls, follow Apple HIG, and document each project component at the level of the Wanted Design System.”** dsstack assigns a role to each source and tests the resulting components on a product screen. [Live Figma case and verification](evals/ios-glass/README.md).

[Verification results](evals/verification.md) record which clients loaded the plugin and which produced a model response. [Reproduce the checkout checks](evals/checkout/README.md) to exercise a broken binding, its repair, a screenshot-only handoff and component reuse. The installed [eval cases](skills/eval/cases.md) cover additional workflows.

[Four runnable demo projects and Codex results](demos/RESULTS.md) cover system creation, token migration, keyboard interaction and a read-only SVG audit.

The [Wanted Figma reference audit](evals/wanted-figma/README.md) includes a complete source inventory and live checks of the instance-origin example.

## License

Original material in this repository is available under the [MIT License](LICENSE). Third-party demo assets, including design-system components shown in the [Figma demo](demos/figma-brand/README.md), remain subject to their respective owners' terms.
