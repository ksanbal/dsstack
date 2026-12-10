---
name: sanbal-eval
description: Run real scenarios to evaluate whether dsstack principles hold across tools, workflows and capability limits. Use when the user asks to evaluate dsstack or its skills.
---

# Eval

Evaluate observed behavior, not whether this Markdown contains the right words. Apply [design-mode](../sanbal-design-mode/SKILL.md) and the relevant [design](../sanbal-design-mode/contracts/design.md), [system](../sanbal-design-mode/contracts/system.md), [validation](../sanbal-design-mode/contracts/validation.md), and [delegation](../sanbal-design-mode/contracts/delegation.md) contracts. Use the [scenario cases](cases.md) or user-supplied cases.

1. Select cases and record their goal, actual host and available tools, required fixtures, and observable acceptance criteria before running. Use authorized isolated or disposable artifacts; preserve existing user assets and never send test data to an external service without authorization. Mark a case blocked when its required environment or permission is missing.
2. For each runnable case, invoke the host's real agent or skill with dsstack active and the case prompt. Start a fresh context where the host supports it and observe actual tool calls, responses and resulting artifacts. Restrict capabilities only through the host's real permissions or tool configuration, not by pretending a check failed. Do not replace a run with a thought experiment or a review of the case text.
3. Assess each criterion against recorded behavior and artifact evidence. An independent evaluator should assess results when available; if the same agent assesses its own work, label that limitation and do not call its self-assessment independent verification. An independent objective check supports only what it measures. Distinguish pass, fail and blocked or unverified. A missing run or a required render, binding inspection or independent check cannot pass. When a case deliberately removes a capability, truthful disclosure can pass the disclosure criterion while the underlying design check remains unverified.
4. Report per-case status, host and skill invocation, links or paths to the actual evidence, failures, blocked checks and a concise overall assessment. If no actual case could run, report that evaluation was blocked. Never infer a passing result from a prompt, intended behavior, a tool listing, or an absent error.
