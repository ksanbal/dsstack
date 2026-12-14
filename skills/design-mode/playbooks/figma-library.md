# Build and verify a Figma library

Use this path when Figma is the destination. A designer should be able to find a rule, see it applied, insert the asset, and change supported properties while keeping its system connections. Match the depth to the requested product and inventory.

## Establish what belongs in the library

Inspect the target, its enabled libraries and any existing project handoff before writing. Distinguish the reference file from the authorized destination. For a whole-file reference review, enumerate every page, local variable collection, mode, style type, component set and standalone component. Include the variants under each set. Reconcile per-page counts, including empty pages, and inspect page renders. Inspect representative sources and trace guide instances back to their masters. Record which checks cover every item and which use samples.

Use the reference to learn what decisions need documenting. Build the project's own system from its approved requirements, product screens and existing assets. For each in-scope family, record its purpose, source decision, required states and modes, and where it will be used. Keep unresolved proposals identifiable. Preserve canonical IDs and links on reruns. Add missing items and repair existing ones in place.

### Synthesize a project system

For every recurring decision, record **role → governing guidance → adopted source and variant → project asset → fallback → consumer check**. Identify which decisions a reference owns. A request for documentation as detailed as another system sets the depth of the guides. Build the project's own role inventory from product tasks. Select one canonical asset per role and platform in the project index, and identify retained reference assets as such.

For example, a request for Apple HIG, the iOS 27 Kit and Wanted-level documentation gives the HIG authority over placement and behavior, the Apple kit authority over platform construction, and Wanted the role of documentation reference. Locate the named kit and inspect an inserted candidate and its visible descendants. Choose controls that implement the requested material. Create project-owned components with connected kit instances, reusable project tokens, editable states and a documented opaque fallback. Keep ordinary content rows on content surfaces.

Give each adopted family a guide with purpose, anatomy, selectable properties and states, placement, exceptions, accessibility behavior, a linked live specimen and a source link. Compose a real product task using the canonical assets. For a floating control, place changing scroll content behind it and verify the hierarchy at working scale. Check its remote kit key, effective material, active/inactive states, light/dark appearance and reduced-transparency design separately. In Figma, [inspect visible effects](../../build-system/scripts/inspect-material.js) on the actual kit instance inside the consumer. A hidden glass layer, a blur-only substitute, or a visually similar detached frame cannot establish this requirement. Record which decisions require runtime testing.

Use a second consumer built from the project handoff and a negative control with the same silhouette. Verify the consumer chooses the canonical family, rejects the missing material, and follows a reversible change to the shared definition. Keep publication and runtime accessibility results separate from local Figma verification.

### When the user requests the same structure and elements

Treat the named reference as the required inventory. Capture exact page names, order, separators, parent paths, public and internal families, standalone components, variants and their editable properties. Inventory variable collections, modes, values and aliases, plus styles and their definitions. Include guide specimens and example compositions. Distinguish required reference elements from project-specific extensions such as an existing iOS kit.

Map each source item to a native destination item. Preserve editable hierarchy, component links, bindings and mode behavior. Prefer a native Figma copy when it retains those relationships. Check what actually arrived: a pasted instance can still point to the reference library, and an alias can still resolve through the source file. Keep intended upstream kit dependencies and relink internal dependencies to destination definitions. Preserve existing project content and stable IDs within the matching pages.

Compare the two inventories in both directions using exact names, types, paths and variant/property values. Compare resolved modes, styles and the source family of guide instances. Inspect renders for every nonempty page. Report missing, extra, mismatched and unverified items separately, including approved project extensions. Matching counts or a representative family alone cannot establish full equivalence.

For the structural check, load [the read-only page inventory](../../build-system/scripts/read-page-inventory.js) into a Figma Plugin API call. Call `readPageInventory(page, extensionIds)` on corresponding pages in document order and diff the returned records. Pass only IDs of known project extensions, list them in the report, and verify their connections separately. When the result exceeds a tool's output limit, compare the roots and page name first, then return `assets.slice(offset, offset + limit)` until every record has been inspected. Check variable/style definitions, swap targets and rendered specimens separately.

Verify nested instances on the active page with `figma.skipInvisibleInstanceChildren = false` in the audit call. Match main-component keys to the destination inventory, including hidden slots. Inspect instance-swap overrides on their owning instance. Changing a parent can regenerate descendant IDs, so read the resulting tree again before checking or repairing a child. Keep upstream kit instances connected to their original library.

## Populate the file

Organize these destinations as pages or sections using the project's naming and language. A full library needs usable content in each applicable destination.

| Destination | What a designer should find and use |
| --- | --- |
| Start here and updates | A linked index by task, library name, how to enable it, one first-use example, and what changed in this revision. Link to the actual foundations, source families, guides and example screens. |
| Foundations | Editable primitive and semantic variables, their aliases, values and applicable modes. Show paired foreground/background roles on real surfaces. Document typography through shared text styles and readable samples. Show spacing, grids, effects and viewport changes when the product uses them. |
| Brand and layout resources | The project's approved icons, marks and layout elements, with sizing, alignment or placement rules where relevant. Expose reusable public families and keep construction helpers clearly identifiable. |
| Component sources | Main components and sets grouped in terms designers search for. Give each public family a useful Assets name and a short usage description. Use supported variants for meaningful axes and text, boolean or swap properties for configurable content. Bind relevant fills, text styles, dimensions and spacing. Use Auto Layout and resizing behavior where content varies. |
| Usage guides | For every public family, give its purpose, when to choose it, available properties and supported combinations. Place editable instances beside the instructions and link back to the main family. Show a meaningful edge case or misuse when the choice is easy to get wrong. Include relevant interaction, keyboard, focus, target size and contrast rules. Link related families when the choice between them matters. |
| Product examples | Compose representative product tasks with these instances. Exercise realistic labels, different content lengths, the agreed screen sizes, modes, and relevant empty, loading or error states. Keep component connections and approved overrides inspectable. |

Review the pages in the canvas at overview scale for navigation and at working scale for legibility, grouping, alignment and clipped content. Use a consistent reading order across families: purpose, choices, examples. A populated guide with a broken instance still needs repair. A single-family request can put its source, guidance and specimen in one section.

## Verify reuse

1. **Coverage and structure.** Reconcile the agreed inventory against actual node IDs, variables and styles. For every public family check its source, supported properties/variants, guide and at least one linked usage specimen. Inspect relevant bindings on the layers that draw the result and verify resolved values for each required mode. Render representative combinations and document the states checked.
2. **Local Assets.** Search using the public name and insert a representative instance into a designated example or test area. Inspect its main component or variant's parent set. Verify a label edit and a supported variant or property change preserve the source. Report separately when the host can insert by ID but cannot verify Assets search.
3. **Shared library.** When cross-file reuse is requested, publish only to the authorized audience using the available editor or host. Read back the release state. With that library enabled in a separate consumer file, find the asset through Assets or library search, insert it and compare its remote source key to the expected family. Verify required bindings and effective properties in that file. Local creation, publication and consumer insertion each need their own evidence. If publishing requires a user action, identify the file, action and unverified downstream checks.
4. **Changes and violations.** For an authorized test update, change a semantic role or source property, publish when applicable, accept the update in the consumer and inspect the new value and preserved overrides. In a disposable fixture, also check a detached copy, a same-named instance from a different family, or a same-value literal in place of a required binding. Lint should name the affected layer and failed rule. Restore temporary changes and read back the restored state.
5. **Next session.** In the project's existing design-system entry point (for example its design README or authorized `.dsstack/settings.md`), record the canonical library file, index and family links, published status, consumer example, and unresolved exceptions. Include stable keys for identities that must work across files. Return the handoff directly when no persistent project location is in scope. A fresh design request should find the right family from that project context.

An objective source check for a Figma-capable host is below. Supply the actual instance ID from the consumer and a key recorded **from the source library**. A component-set key accepts any of its variants. A main-component key requires that exact variant or standalone component. For same-file checks, also record the local source node ID. Inspect exposed properties, paint/style bindings and accessibility separately.

```js
async function inspectOrigin(instanceId, expectedSourceKey, requireRemote = false) {
  if (!expectedSourceKey) throw new Error("A source component or set key is required");
  const instance = await figma.getNodeByIdAsync(instanceId);
  if (!instance) return { status: "unverified", reason: "Instance unavailable" };
  if (instance.type !== "INSTANCE") return { status: "failed", actualType: instance.type };
  const main = await instance.getMainComponentAsync();
  if (!main) return { status: "unverified", reason: "Main component unavailable" };
  if (!main.parent && main.key !== expectedSourceKey) {
    return { status: "unverified", reason: "Source family unavailable", mainKey: main.key };
  }
  const family = main.parent?.type === "COMPONENT_SET" ? main.parent : main;
  const matches = main.key === expectedSourceKey || family.key === expectedSourceKey;
  return {
    status: matches && (!requireRemote || main.remote) ? "passed" : "failed",
    instanceId, mainId: main.id, mainKey: main.key, familyId: family.id, familyKey: family.key,
    remote: main.remote
  };
}
```

Set `requireRemote` for cross-file checks. If the host cannot traverse a remote variant's parent set, compare the remote main's key against that variant's independently recorded source key, or mark family membership unverified. A host that exposes only the name, ID of the instance, or a render can verify appearance while leaving origin unverified.
