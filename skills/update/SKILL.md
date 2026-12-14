---
name: update
description: Change an approved visual design system and assess its effects on design assets and consumers. Use for design-system changes, not general software updates.
---

# Update a design system

Apply [design mode](../design-mode/SKILL.md), the [system contract](../design-mode/contracts/system.md), and the [validation contract](../design-mode/contracts/validation.md). Make only the changes authorized by the user's request.

Identify the existing source of truth and the affected tokens, components, variants, and consumers. Preserve existing relationships and intended behavior unless the requested change requires otherwise. When a change replaces or removes a rule or asset, identify affected uses and any migration or compatibility consequences before treating the change as complete.

Verify the actual changed definitions and affected artifacts that can be inspected. Check semantic bindings, resolved values, and relevant states where the change can affect them. Confirm that rendered results still meet applicable rules when the update reaches a design. A changed definition is not evidence that every consumer has adopted it.

For a Figma library, update existing definitions in place and refresh affected guidance and specimens within scope. Record the existing consumer's ID, origin, overrides and resolved values before an authorized update. Verify [publication and adoption](../design-mode/playbooks/figma-library.md#verify-reuse) separately by inspecting that same consumer after acceptance. Inserting a new instance cannot establish that an old one migrated. Leave pending publication or acceptance explicit.

Report the approved change, the locations and consumers updated, evidence of the resulting behavior, and any remaining migration or verification gaps. Distinguish proposed changes from changes actually applied.
