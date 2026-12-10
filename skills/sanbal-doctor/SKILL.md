---
name: sanbal-doctor
description: Inspect the current host's design, system and verification capabilities and report limitations. Use when diagnosing whether dsstack can perform or verify a task.
---

# Doctor

Apply [design-mode](../sanbal-design-mode/SKILL.md) and the [validation contract](../sanbal-design-mode/contracts/validation.md). Inspect the current environment for capabilities relevant to the user's task, without requiring a particular tool.

1. Identify the target, authorized access and existing system or rules where known. Discover applicable host tools, skills and configuration without printing secrets.
2. For each relevant capability, distinguish **verified** by an actual safe check, **available but untested**, **unavailable**, and **unknown**. Consider reading and editing artifacts, discovering assets and tokens, inspecting properties and bindings, viewing a real render, checking accessibility, and obtaining an independent review or objective check. Do not infer write access from read access or independent review from multiple passes by one author.
3. Use only authorized, non-destructive checks. A tool listing establishes availability, not that the target can be accessed or a particular operation succeeds. Do not edit a design, change configuration, or install anything just to diagnose it unless the user requested that action.
4. Report the evidence for each conclusion, the resulting task or verification gaps, and a practical next step for each material gap. A missing capability is a limitation, not a successful check. Do not represent a required but unavailable verification as complete.
