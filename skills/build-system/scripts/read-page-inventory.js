// Run inside the Figma Plugin API on each file. A path's index distinguishes same-named siblings.
async function readPageInventory(page, extensionIds = []) {
  await page.loadAsync()
  const excluded = new Set(extensionIds)
  const roots = []
  const assets = []
  const instances = []

  function visit(node, path) {
    const isSet = node.type === 'COMPONENT_SET'
    if (isSet || node.type === 'COMPONENT') {
      const row = { path }
      if (isSet || node.parent.type !== 'COMPONENT_SET') {
        row.properties = Object.entries(node.componentPropertyDefinitions).map(([key, property]) => ({
          name: key.replace(/#\d+:\d+$/, ''),
          type: property.type,
          // Swap targets have file-specific identities and need a separate source-to-destination check.
          ...(property.type === 'INSTANCE_SWAP' ? {} : { default: property.defaultValue }),
          ...(property.variantOptions ? { options: property.variantOptions } : {})
        }))
      }
      assets.push(row)
    }
    // An instance is a placement, not another copy of its source definitions.
    if (node.type === 'INSTANCE') instances.push(path)
    else if ('children' in node) visitChildren(node, path)
  }

  function visitChildren(parent, path) {
    const children = parent.children.filter(child => !excluded.has(child.id))
    children.forEach((child, index) => {
      const segment = [index, child.type, child.name]
      if (parent === page) roots.push(segment)
      visit(child, [...path, segment])
    })
  }

  visitChildren(page, [])
  return { page: page.name, roots, assets, instances }
}
