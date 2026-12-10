---
name: sanbal-audit
description: Audit an existing visual design system or interface against its approved design rules and actual artifacts. Use for design audits, not general software or security audits.
---

# Design audit

Apply [design mode](../sanbal-design-mode/SKILL.md), the [system contract](../sanbal-design-mode/contracts/system.md), and the [validation contract](../sanbal-design-mode/contracts/validation.md).

Identify the scope and the authoritative system or rules that apply. Examine the actual artifacts in scope and distinguish approved rules, existing usage, and undocumented conventions. If sources disagree, report the conflict instead of choosing an authority without evidence.

Inspect the relationships that matter to the request. Examples include semantic tokens and their resolved values, component variants and states, reuse, responsive behavior, and accessibility in the contexts where they appear. A color match alone does not establish a token binding, and a source definition alone does not establish how a rendered interface behaves.

For each finding, identify the artifact and location, the applicable expectation, the observed evidence, and the effect on users or the system. Distinguish a verified violation from a risk or an unverified area. Report coverage limits and recommend changes within the requested scope. Do not modify the system or design unless the user also requested changes.
