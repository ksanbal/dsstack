---
name: sanbal-swarm
description: Divide independent design work safely and consolidate its evidence. Use for parallel or separately scoped work when delegation is available and authorized.
---

# Swarm

Use [design-mode](../sanbal-design-mode/SKILL.md) and the [delegation contract](../sanbal-design-mode/contracts/delegation.md). Parallel execution is optional; outcome contracts apply to every slice.

1. State the goal and divide work into independent slices with clear ownership, outputs, constraints and checks. Give each contributor the user intent, applicable system and rule sources, evidence requirements and a way to report blocked work.
2. Check the host's delegation support and authorization. Assign separate writable files, copies or design targets; do not let concurrent workers modify the same shared artifact or system definition. Use confirmed model and effort settings only. When isolation is unavailable, serialize or keep work read-only.
3. Run authorized independent slices in parallel when possible. Otherwise execute them sequentially and label that fallback; it is not independent review. Never claim a worker ran when none did.
4. Collect actual results, inspect their evidence and reconcile conflicts before integrating changes. Track every slice as complete, failed or blocked, including missing outputs. Verify the combined artifact and report what ran, what remains and any missing independent verification; no missing slice counts as a pass.
