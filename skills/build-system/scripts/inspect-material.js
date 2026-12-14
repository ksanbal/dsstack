// Pass the actual kit instance inside the consumer, after verifying its source key.
function inspectVisibleEffects(root, type) {
  const layers = []
  function hidden(node) {
    return node.visible === false || node.opacity === 0
  }
  function visit(node) {
    if (hidden(node)) return
    if (Array.isArray(node.effects) && node.effects.some(e => e.type === type && e.visible !== false)) {
      layers.push({ id: node.id, name: node.name })
    }
    if ('children' in node) node.children.forEach(visit)
  }
  for (let parent = root.parent; parent; parent = parent.parent) {
    if (hidden(parent)) return layers
  }
  visit(root)
  return layers
}
