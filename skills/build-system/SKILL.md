---
name: build-system
description: Create or extend a product design system. For Figma libraries, turn research into documented variables, styles, component sets, and assets that designers can find and insert.
---

# Build a design system

Apply [design mode](../design-mode/SKILL.md) and the [system contract](../design-mode/contracts/system.md). Use the project's existing source of truth and assets when they satisfy the need.

For a full library, deliver populated guidance, editable assets and proof of reuse. For a narrower request, verify the requested deliverables. In Figma, [Build and verify a Figma library](../design-mode/playbooks/figma-library.md) gives example methods. Use alternatives that establish the same outcomes in the user's workflow.

Assign each input its requested role before choosing components. Platform guidance can govern behavior, a kit can supply editable controls and materials, and a documentation reference can supply organization and depth. See [project system synthesis](../design-mode/playbooks/figma-library.md#synthesize-a-project-system). Use the full [reference matching checks](../design-mode/playbooks/figma-library.md#when-the-user-requests-the-same-structure-and-elements) only for an explicit requirement to reproduce the reference inventory.

Before editing, match each requested asset to its existing identity, dependencies and consumers. Create missing items and repair existing ones in place. Reconcile again after the change. Repeating a fulfilled request should keep the same identities, counts, links and overrides. Report any necessary replacement and its migration impact.

Define rules that the requested products can actually use. Give each token a clear role, value or reference, and applicable modes or contexts. If semantic tokens resolve through other tokens, preserve the relationship and verify the resolved result. Specify reusable components with the variants, states, behavior, and accessibility requirements that matter to their use. Cover type, color, spacing, and motion only as needed for the scope.

Connect each proposed rule or asset to a real requirement or use. Record where the system is defined, which decisions are approved, and which remain proposals. Reuse existing assets before creating alternatives. Record why a new asset is needed when reuse would not meet the requirement.

Verify the resulting definitions and, where in scope and available, their use in actual artifacts. Where the work includes applied designs, inspect the rendered combinations and component states as well as the system definitions. Report what was created, where it is used, and any unresolved decisions or unverified connections. Do not claim that a specification has been applied to consumers without evidence.
