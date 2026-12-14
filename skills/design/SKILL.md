---
name: design
description: Create or revise a visual interface or product design using applicable design principles and the project's design system. Use for design work, not unrelated engineering design.
---

# Design

Apply [design mode](../design-mode/SKILL.md), the [design contract](../design-mode/contracts/design.md), and the [validation contract](../design-mode/contracts/validation.md). Preserve the user's choice of tools and working method.

Use the existing system and reusable assets when they satisfy the request. Preserve approved semantic roles and component behavior as well as the intended appearance. If an existing asset cannot meet the need, record the reason for a new or changed asset. Do not silently change system rules or work outside the requested scope.

In Figma, resolve the project's library from its existing handoff or enabled libraries. Insert the approved component using Assets or an equivalent supported method and set its exposed properties. Check the original family, variant and required bindings in the resulting screen. Insertion by ID leaves discovery by name unverified. See [consumer verification](../design-mode/playbooks/figma-library.md#verify-reuse).

When several libraries are available, resolve the role and platform through the project's canonical asset index. Carry its placement, material and accessibility rules into the composition and verify the chosen state on the actual screen.

Design for the relevant content, users, and states. Consider hierarchy, readability, spacing, responsive behavior, and accessibility in the contexts the result must support. Include empty, loading, error, focus, or disabled states when they are relevant to the requested experience. Avoid treating a single ideal state as evidence for all states.

Inspect the actual rendered result and check it against the intent and applicable rules. If work moves between media or tools, verify both visual fidelity and the design-system relationships the destination must retain. Identify the final artifact, supporting evidence, and any unverified states or constraints. If no system can be established or inspected, disclose that system conformance is unverified and distinguish exploration from an approved design.
