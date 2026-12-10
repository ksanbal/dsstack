---
name: sanbal-lint
description: Check a visual design or design system against explicit, applicable design rules. Use for design-rule compliance, not general code linting.
---

# Design lint

Apply [design mode](../sanbal-design-mode/SKILL.md) and the [validation contract](../sanbal-design-mode/contracts/validation.md). Check the actual artifact against the rules approved for its scope.

For each applicable rule, identify the relevant property and evidence. Check token references and resolved values when the rule concerns system bindings. Visual similarity alone is insufficient. For contrast or other context-dependent rules, assess the actual foreground and composed background in the relevant state. Check relevant variants, viewports, and states where available, and report coverage gaps.

Report each outcome as passed, failed, unverified, or not applicable with a reason. For a failure, identify the artifact and location, the rule, the expected and observed values or behavior, and a correction. An inaccessible property, missing rule, or uninspected state is unverified, not a pass. Keep subjective visual judgments separate from rule violations and route them to [design review](../sanbal-review/SKILL.md) when useful. Do not change the design unless changes were requested.
