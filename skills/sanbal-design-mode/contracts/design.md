# Design outcome contract

Use this contract when producing or changing a design artifact, including design expressed in code.

## Required outcome

- Satisfy the user's stated intent, audience, and scope. Identify relevant existing assets and approved rules. Reuse suitable assets or explain the need for new ones.
- Apply the relevant system and accessibility rules. Keep the intended hierarchy, typography, color, spacing, states, content, and behavior coherent for the target context. Record any approved exception and its scope.
- Inspect the actual rendered final artifact in the target environment and relevant states. Identify the artifact and the states inspected. A description, source inspection, or intermediate preview is not final-render evidence.
- Verify the result independently under the [validation contract](validation.md). Check requirements and claims against actual evidence. If independent verification or an actual render is unavailable, report the outcome as incomplete rather than verified.
- When converting an artifact, also apply [visual parity](../references/visual-parity.md). Preserve system connections and behavior, or disclose each loss.
- Preserve unrelated assets and rules. Report changes, evidence, exceptions, and remaining unknowns using the [evidence format](../references/evidence-format.md).

An exploratory artifact may use provisional values when no approved system is available. Label it provisional. Do not imply that exploration has met production or system compliance requirements.
