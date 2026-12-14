---
name: lint
description: Check a visual design or design system against explicit, applicable design rules. Use for design-rule compliance, not general code linting.
---

# Design lint

Apply [design mode](../design-mode/SKILL.md) and the [validation contract](../design-mode/contracts/validation.md). Check the actual artifact against the rules approved for its scope.

For each applicable rule, identify the relevant property and evidence. Check token references and resolved values when the rule concerns system bindings. Visual similarity alone is insufficient. For contrast or other context-dependent rules, assess the actual foreground and composed background in the relevant state. Check relevant variants, viewports, and states where available, and report coverage gaps.

For Figma library consumers, check the expected source family, variant and exposed properties as well as bindings on the actual painted or styled layer. Compare with an identity recorded independently from the approved source. Report detached copies, wrong-library instances and same-value literals against the specific rule they break. The [Figma examples](../design-mode/playbooks/figma-library.md#verify-reuse) include read-only checks. Do not create specimens, change modes or publish as part of a read-only check.

For an adopted material rule, verify the role, placement, source key, visible material and fallback independently. Compare a standard state with its accessible alternative. An Apple library connection alone proves only origin. An opaque accessibility specimen must retain usable controls and an opaque backing even when the glass effect is absent.

Report each outcome as passed, failed, unverified, or not applicable with a reason. For a failure, identify the artifact and location, the rule, the expected and observed values or behavior, and a correction. An inaccessible property, missing rule, or uninspected state is unverified, not a pass. Keep subjective visual judgments separate from rule violations and route them to [design review](../review/SKILL.md) when useful. Do not change the design unless changes were requested.
