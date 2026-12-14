# Design system outcome contract

Use this contract when creating, adopting, or changing a design system. It also applies to claims that a design follows an existing system.

## Required outcome

- Identify the authoritative system, its version or current state, and the approved scope. If none is available, state that. Do not claim compliance with an unidentified system.
- For multiple sources, identify which source governs behavior, materials, visual tokens and documentation depth. Record the canonical project choice for each consumer role. For a build, verify it on a fresh composition with the local definitions and intended upstream dependencies when authorized. For read-only work, inspect existing consumers and disclose any missing evidence.
- Inspect relevant existing assets, rules, and consumers before adding or changing them. Reuse suitable assets, or give a reason supported by the requirements for creating or changing one.
- Describe the rules needed by this task in their existing authoritative location. Cover relevant semantic tokens, components, variants, states, accessibility, and usage constraints. Record dependencies and consumer impact when a change can affect them.
- For a reusable library, verify the requested coverage, editable properties, bindings and reuse. Record local creation, discovery by name, publication, cross-file insertion and update adoption separately. Identify each required outcome that lacks evidence. A host may offer equivalent ways to verify the same property. See the [Figma examples](../playbooks/figma-library.md#verify-reuse).
- Preserve existing connections and intended behavior. Confirm that actual assets and consumers reference the approved rules where the environment permits.
- Verify the changed system or adoption with the [validation contract](validation.md). Report conflicts, exceptions, unverified links, and their impact. Do not call an unapproved proposal an approved rule.

An exploratory design can precede a system. Label provisional choices, their source, and any unresolved system relationship. Do not require a new system or a specific documentation format solely to explore.
