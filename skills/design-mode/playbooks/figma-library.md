# Build and verify a Figma library

Use the parts that match the requested deliverable. A designer should be able to find a rule, see it applied, insert the asset, and change supported properties while keeping its system connections. The Plugin API examples are optional. Use equivalent evidence from the user's tools when available.

For research, documentation or review, inspect existing examples. Change only the requested deliverable. A reference file, a library destination and a consumer file have different roles. Permission to work in one does not extend to the others. Keep test writes in an authorized fixture.

## Establish what belongs in the library

Inspect the target, its enabled libraries and any existing project handoff before writing. Distinguish the reference file from the authorized destination. For a whole-file reference review, enumerate every page, local variable collection, mode, style type, component set and standalone component. Include the variants under each set. Reconcile per-page counts, including empty pages, and inspect page renders. Inspect representative sources and trace guide instances back to their masters. Record which checks cover every item and which use samples.

Use the reference to learn what decisions need documenting. Build the project's own system from its approved requirements, product screens and existing assets. For each in-scope family, record its purpose, source decision, required states and modes, and where it will be used. Keep unresolved proposals identifiable. Preserve canonical IDs and links on reruns. Add missing items and repair existing ones in place.

### Synthesize a project system

For every recurring decision, record **role → governing guidance → adopted source and variant → project asset → fallback → consumer check**. Identify which decisions a reference owns. A request for documentation as detailed as another system sets the depth of the guides. Build the project's own role inventory from product tasks. Select one canonical asset per role and platform in the project index, and identify retained reference assets as such.

For example, a request for Apple HIG, the iOS 27 Kit and Wanted-level documentation gives the HIG authority over placement and behavior, the Apple kit authority over platform construction, and Wanted the role of documentation reference. Locate the named kit and inspect an inserted candidate and its visible descendants. Choose controls that implement the requested material. Create project-owned components with connected kit instances, reusable project tokens, editable states and a documented opaque fallback. Keep ordinary content rows on content surfaces.

Give each adopted family a guide with purpose, anatomy, selectable properties and states, placement, exceptions, accessibility behavior, a linked live specimen and a source link. Compose a real product task using the canonical assets. For a floating control, place changing scroll content behind it and verify the hierarchy at working scale. Check its remote kit key, effective material, active/inactive states, light/dark appearance and reduced-transparency design separately. In Figma, [inspect visible effects](../../build-system/scripts/inspect-material.js) on the actual kit instance inside the consumer. A hidden glass layer, a blur-only substitute, or a visually similar detached frame cannot establish this requirement. Record which decisions require runtime testing.

For an authorized reuse test, try a fresh consumer using only the handoff. Check a standard specimen first, then remove its visible material in a disposable copy and repeat the same check. Verify that the source key survives and the material check fails. A specimen that began without the effect cannot test its removal. Keep publication and runtime accessibility results separate from local Figma verification.

### When the user requests the same structure and elements

Treat the named reference as the required inventory. Capture exact page names, order, separators, parent paths, public and internal families, standalone components, variants and their editable properties. Inventory variable collections, modes, values and aliases, plus styles and their definitions. Include guide specimens and example compositions. Distinguish required reference elements from project-specific extensions such as an existing iOS kit.

Map each source item to a native destination item. Preserve editable hierarchy, component links, bindings and mode behavior. Prefer a native Figma copy when it retains those relationships. Check what actually arrived: a pasted instance can still point to the reference library, and an alias can still resolve through the source file. Keep intended upstream kit dependencies and relink internal dependencies to destination definitions. Preserve existing project content and stable IDs within the matching pages.

Compare the two inventories in both directions using exact names, types, paths and variant/property values. Compare resolved modes, styles and the source family of guide instances. Inspect renders for every nonempty page. Report missing, extra, mismatched and unverified items separately, including approved project extensions. Matching counts or a representative family alone cannot establish full equivalence.

### Read-only comparison with the Plugin API

For each corresponding page, use only known project extensions as exclusions. List their file-specific IDs and verify them separately. Include extensions on master pages when normalizing paths. Keep the file revisions fixed while paging.

1. [Page inventory](../../build-system/scripts/read-page-inventory.js) — `await readPageInventory(page, extensionIds)` returns the page name, ordered roots, asset paths and definitions, and instance placement paths up to each outer instance. Compare all four fields. For large outputs, return counts and bounded slices of both `assets` and `instances`. Check variable and style definitions, swap targets and renders separately.
2. [Instance origins](../../build-system/scripts/inspect-origin.js) — on the active page use `await readInstanceOrigins(page, extensionIds, offset, limit)` in each file. Start at zero. Compare corresponding results with `compareInstanceOrigins(source, target)`. Advance by the number of rows returned until both totals are covered. Reduce the limit if a host truncates output. A passing window covers only its rows. Keep failures and unknowns from every window.
3. The origin check includes hidden slots. It compares each placement and its exact local master path, including same-named siblings, or the published main key for a retained remote dependency. If a local master has no traversable path, inspect its identity separately and leave that mapping unverified. Check swap overrides on the owning instance. Resolve descendants again after a parent changes.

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
3. **Shared library.** For cross-file reuse, read back the release state of each source family. An unpublished family or unpublished change cannot establish availability of that revision in a consumer. Publish only when authorized for that audience. With the library enabled in a separate consumer file, find the asset through Assets or library search, insert it and compare its remote source key to the expected family. Verify required bindings and effective properties in that file. If publication or access is blocked, identify the file, action and unverified downstream checks.
4. **Changes and violations.** For an authorized test update, change a semantic role or source property, publish when applicable, accept the update in the consumer and inspect the new value and preserved overrides. In a disposable fixture, also check a detached copy, a same-named instance from a different family, or a same-value literal in place of a required binding. Lint should name the affected layer and failed rule. Restore temporary changes and read back the restored state.
5. **Next session.** Return the handoff directly or update the authorized project entry point. Include the canonical file, index, family and guide links, roles and choices, source keys, last checked publication state and date, consumer example, and unresolved exceptions. In a fresh session, recheck the linked identities and release state before using them. If the name matches but the key changed, resolve the discrepancy before substituting an asset.

### Check one consumer

Load [inspect-origin.js](../../build-system/scripts/inspect-origin.js) in a Plugin API call. Supply the actual instance ID from the consumer and a key recorded **from the source library**. A component-set key accepts any of its variants. A main-component key requires that exact variant or standalone component.

```js
return await inspectOrigin(instanceId, expectedSourceKey, requireRemote)
```

Set `requireRemote` to true for cross-file checks. For same-file checks also verify the local source node ID and `remote === false`. If a remote parent is inaccessible, compare the variant's independently recorded key or leave family membership unverified.

For a rule requiring one solid opaque paint, [inspect-material.js](../../build-system/scripts/inspect-material.js) provides `await hasOpaqueBoundFill(layer, variableId)`. Supply the expected semantic variable ID in the consumer file after checking its identity. It checks the visible branch, binding, resolved alpha and paint RGB. For layered fills, blending, clipping, overlays and contrast, inspect the composed render separately. Check exposed properties, active modes and accessibility independently.
