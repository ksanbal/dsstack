function effectiveOpacity(node) {
  let opacity = 1
  for (let layer = node; layer; layer = layer.parent) {
    if (layer.visible === false) return 0
    opacity *= layer.opacity ?? 1
  }
  return opacity
}

// Pass the actual kit instance inside the consumer, after verifying its source key.
function inspectVisibleEffects(root, type) {
  const layers = []
  function visit(node) {
    if (node.visible === false || node.opacity === 0) return
    if (Array.isArray(node.effects) && node.effects.some(e => e.type === type && e.visible !== false)) {
      layers.push({ id: node.id, name: node.name })
    }
    if ('children' in node) node.children.forEach(visit)
  }
  if (effectiveOpacity(root.parent) > 0) visit(root)
  return layers
}

// For rules requiring one opaque solid fill. Check its actual mode and paint separately from the ID.
async function hasOpaqueBoundFill(node, variableId) {
  if (!variableId) throw new Error('An expected semantic variable ID is required')
  if (!node || effectiveOpacity(node) !== 1 || !Array.isArray(node.fills)) return false
  const paints = node.fills.filter(p => p.visible !== false && p.opacity !== 0)
  const paint = paints[0]
  if (paints.length !== 1 || paint.type !== 'SOLID' || (paint.opacity ?? 1) !== 1 ||
      paint.boundVariables?.color?.id !== variableId) return false
  const variable = await figma.variables.getVariableByIdAsync(variableId)
  if (!variable) throw new Error('Variable unavailable: ' + variableId)
  const { value, resolvedType } = variable.resolveForConsumer(node)
  return resolvedType === 'COLOR' && (value?.a ?? 1) === 1 &&
    ['r', 'g', 'b'].every(channel => Math.abs(paint.color?.[channel] - value?.[channel]) < 0.00001)
}
