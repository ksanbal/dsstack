// Read-only Figma Plugin API checks. Record expected keys from the approved source.
async function inspectOrigin(instanceId, expectedSourceKey, requireRemote = false) {
  if (typeof expectedSourceKey !== 'string' || !expectedSourceKey.trim()) throw new Error('A source component or set key is required')
  try {
    const instance = await figma.getNodeByIdAsync(instanceId)
    if (!instance) return { status: 'unverified', instanceId, reason: 'Instance unavailable' }
    if (instance.type !== 'INSTANCE') return { status: 'failed', instanceId, actualType: instance.type }
    const main = await instance.getMainComponentAsync()
    if (!main) return { status: 'unverified', instanceId, reason: 'Main component unavailable' }
    const family = main.parent?.type === 'COMPONENT_SET' ? main.parent : main.parent ? main : null
    const evidence = { instanceId, mainId: main.id, mainKey: main.key, remote: main.remote,
      familyId: family?.id, familyKey: family?.key }
    if (requireRemote && !main.remote) return { ...evidence, status: 'failed', reason: 'Local source' }
    if (main.key === expectedSourceKey || family?.key === expectedSourceKey) return { ...evidence, status: 'passed' }
    if (!main.key || !family?.key) {
      return { ...evidence, status: 'unverified', reason: 'Source family unavailable' }
    }
    return { ...evidence, status: 'failed', reason: 'Different source' }
  } catch (error) {
    return { status: 'unverified', instanceId, reason: String(error) }
  }
}

// Compare local masters by exact position across copies. Remote masters retain their published key.
async function readInstanceOrigins(page, extensionIds = [], offset = 0, limit = 100) {
  if (page?.type !== 'PAGE' || page.id !== figma.currentPage.id) throw new Error('Use the active page')
  if (!Number.isSafeInteger(offset) || offset < 0 || !Number.isSafeInteger(limit) || limit < 1) {
    throw new Error('Expected a nonnegative offset and positive limit')
  }
  const excluded = new Set(extensionIds)
  function pathOf(node) {
    const path = []
    while (node && node.type !== 'DOCUMENT') {
      const parent = node.parent
      if (!parent || excluded.has(node.id)) return null
      // A project can have extra pages. Only equal page names need an ordinal.
      const index = parent.children.filter(n => !excluded.has(n.id) &&
        (node.type !== 'PAGE' || n.name === node.name)).findIndex(n => n.id === node.id)
      if (index < 0) return null
      path.unshift([index, node.type, node.name])
      node = parent
    }
    return path
  }
  const previous = figma.skipInvisibleInstanceChildren
  try {
    figma.skipInvisibleInstanceChildren = false
    const instances = page.findAllWithCriteria({ types: ['INSTANCE'] }).filter(node => {
      if (excluded.size) {
        for (let n = node; n; n = n.parent) if (excluded.has(n.id)) return false
      }
      return true
    })
    const rows = []
    for (const instance of instances.slice(offset, offset + limit)) {
      const row = { id: instance.id }
      try {
        row.path = pathOf(instance)
        const main = await instance.getMainComponentAsync()
        if (main?.remote) row.remoteKey = main.key
        else if (main) {
          row.localPath = pathOf(main)
          if (!row.localPath) row.unmappedLocalKey = main.key
        }
        if (!row.path || !(row.remoteKey || row.localPath)) row.unverified = 'Placement or source unavailable'
      } catch (error) {
        row.unverified = String(error)
      }
      rows.push(row)
    }
    return { page: page.name, total: instances.length, offset, rows }
  } finally {
    figma.skipInvisibleInstanceChildren = previous
  }
}

// A result covers just the supplied window. Check every offset before claiming page parity.
function compareInstanceOrigins(source, target) {
  if (source.page !== target.page || source.total !== target.total) {
    return { status: 'failed', reason: 'Page name or instance count changed' }
  }
  if (source.offset !== target.offset || source.rows.length !== target.rows.length ||
      source.offset + source.rows.length > source.total || (!source.rows.length && source.total)) {
    return { status: 'unverified', reason: 'Read matching windows' }
  }
  const differences = []
  const unknown = []
  for (const [index, before] of source.rows.entries()) {
    const after = target.rows[index]
    const pair = { source: before.id, target: after.id }
    const unresolved = [before, after].some(row => row.unverified || !row.path || !(row.localPath || row.remoteKey))
    if (unresolved) unknown.push(pair)
    if (before.path && after.path && JSON.stringify(before.path) !== JSON.stringify(after.path)) differences.push(pair)
    else if (!unresolved && (JSON.stringify(before.localPath) !== JSON.stringify(after.localPath) ||
      before.remoteKey !== after.remoteKey)) differences.push(pair)
  }
  const status = differences.length ? 'failed' : unknown.length ? 'unverified' : 'passed'
  return { status, offset: source.offset, checked: source.rows.length, total: source.total, differences, unknown }
}
