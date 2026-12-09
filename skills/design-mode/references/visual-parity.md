# Visual and system parity

Use this reference when a design moves between representations or tools, including conversion to code or a design canvas.

Identify the source, destination, intended target environment, and scope before claiming parity. Compare the actual rendered source and actual rendered destination for the relevant size, state, and content. Preserve the user's intended hierarchy, geometry, typography, colors, imagery, spacing, and interaction states within the requested tolerances. A screenshot of one representation alone cannot prove parity.

Check system integrity separately from appearance. Inspect semantic token references, reusable component relationships, variants, editable structure, and relevant behavior in the destination where those properties apply. A visual match does not establish those connections.

Use independent verification under the [validation contract](../contracts/validation.md). Link evidence to each material comparison. Report missing source or destination renders, unsupported features, visual differences, lost bindings, and unchecked states. A destination with an unverified or lost required property is not verified as equivalent. Preserve source assets unless the user authorizes a change.
