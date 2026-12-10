---
name: sanbal-correct
description: Identify and address recurring design or agent-work problems at their cause. Use when the user asks to correct repeated mistakes or improve the system behind them.
---

# Correct

Apply [design-mode](../sanbal-design-mode/SKILL.md), the [system contract](../sanbal-design-mode/contracts/system.md), and the [validation contract](../sanbal-design-mode/contracts/validation.md).

1. Examine the task's relevant artifacts and history. Group evidenced repeats by cause, citing each occurrence; label a single occurrence as a hypothesis rather than a recurring pattern. Do not search unrelated private history.
2. Choose the smallest authorized change that addresses the cause. Reuse existing system assets and checks, and preserve the user's workflow. Prefer an enforceable project or design-system mechanism when appropriate, but do not add tool-specific requirements, change approved rules without the required authorization, or substitute documentation for an available real check.
3. Verify the change against a real example of the problem and relevant unaffected behavior. When the environment cannot reproduce a past failure or inspect the result, disclose the gap; never claim the correction is proven.
4. Report the evidence, cause, change or proposed change, verification and remaining limitations. Leave out unrelated cleanup.
