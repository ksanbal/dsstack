# Validation outcome contract

Use this contract for validation, review, and completion claims.

## Required outcome

- Name the artifact, its version or state, the applicable requirements, and the scope of each check. Inspect the actual artifact rather than assuming its contents from a plan or an earlier version.
- For design changes, review an actual render in the target environment and relevant states. A render alone does not prove behavior, accessibility, or design-system connections. Check those separately when in scope.
- Verify required outcomes independently. Use a reviewer who did not create the artifact, or an independent objective check that evaluates the artifact through a different source or mechanism. An author's uncorroborated self-check is not independent. State the reviewer or method, what it covered, and what it could not establish.
- Match each material finding or pass claim to observable evidence. Record the method, result, and relevant version, state, or time. A check supports only the properties it measures.
- Classify each applicable outcome as passed, failed, unverified, or not applicable with a reason. Keep known failures and exceptions visible. Passing some checks does not erase a failed or unverified requirement.
- Report completion only when all applicable required outcomes have passed. Otherwise report the incomplete outcome, missing evidence, consequences, and any useful partial results. An authorized exception does not turn an unverified claim into a verified claim.

The [evidence format](../references/evidence-format.md) provides the report fields. No particular tool, reviewer, or fixed procedure is required.
