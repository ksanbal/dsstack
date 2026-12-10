---
name: sanbal-review
description: Review the visual quality and design decisions of an interface or design artifact. Use for design critique, not a general code or document review.
---

# Design review

Apply [design mode](../sanbal-design-mode/SKILL.md), the [design contract](../sanbal-design-mode/contracts/design.md), and the [validation contract](../sanbal-design-mode/contracts/validation.md).

Judge the actual rendered artifact in the relevant context, including its content, size, and user task. Assess the aspects that affect the request, such as hierarchy, legibility, alignment, consistency, feedback, and the clarity of interactive states. Where a design was converted, compare the relevant source and destination results and identify any visible or structural differences.

Ground each finding in an observable location and explain its effect on the intended use. Distinguish a documented rule violation from an informed judgment or a personal preference. Prioritize actionable findings and preserve choices that already serve the goal. Refer measurable rule checks to [design lint](../sanbal-lint/SKILL.md) when useful.

Report the artifact and states reviewed, the evidence for each finding, and areas that could not be inspected. If the rendered result or an independent check is unavailable, disclose the limit rather than reporting a completed visual review.
