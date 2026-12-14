// Run in the dsstack Figma file with inspect-material.js loaded first.
async function verifyIosGlass() {
  const page = await figma.getNodeByIdAsync('88:8356')
  await figma.setCurrentPageAsync(page)
  const tab = await figma.getNodeByIdAsync('89:260')
  const search = await figma.getNodeByIdAsync('89:290')
  const appleKeys = {
    [tab.id]: '971f4862d60ea7fb60429ff57f4e51dc42758f6a',
    [search.id]: 'c89c023d8dafc9e40e826f12778214d2db217534'
  }
  const appearance = await figma.variables.getVariableCollectionByIdAsync('VariableCollectionId:1:564')
  const apple = await figma.variables.getVariableCollectionByIdAsync('VariableCollectionId:d9db42662397f5caf86ba56aafe4ec7588c6e72d/13276:43')
  const stage = figma.createFrame()
  const failures = []
  const checks = []
  function check(condition, label) {
    if (!condition) failures.push(label)
  }
  async function inspect(instance, master, label) {
    const local = await instance.getMainComponentAsync()
    const visibleKit = instance.children.filter(n => n.type === 'INSTANCE' && n.visible && n.opacity > 0)
    check(visibleKit.length === 1, label + ' one active appearance')
    const kit = visibleKit[0]
    const upstream = await kit.getMainComponentAsync()
    check(local?.id === master.id && !local.remote, label + ' project origin')
    check(upstream?.remote && upstream.parent?.key === appleKeys[master.parent.id], label + ' Apple origin')
    const glass = inspectVisibleEffects(kit, 'GLASS').length
    const reduced = master.variantProperties.Transparency === 'Reduced'
    const bgs = kit.findAllWithCriteria({ types: ['INSTANCE'] }).filter(n => n.name === 'BG' && n.visible)
    if (reduced) {
      check(glass === 0 && bgs.length > 0 && bgs.every(n => n.children.every(c => !c.visible) &&
        n.fills.some(p => p.type === 'SOLID' && p.visible !== false && (p.opacity ?? 1) === 1 &&
          p.boundVariables?.color?.id === 'VariableID:1:572')), label + ' opaque backing')
    } else {
      check(glass === (master.variantProperties.Input === 'Editing' ? 2 : 1), label + ' visible glass')
    }
    if (master.parent.id === tab.id) {
      const tabs = kit.findAllWithCriteria({ types: ['INSTANCE'] }).filter(n => n.name === 'Tab')
      const selected = tabs.filter(t => t.componentProperties.Selected?.value === 'True')
      check(tabs.length === 3 && selected.length === 1 &&
        Object.entries(selected[0].componentProperties).find(([key]) => key.startsWith('Label#'))?.[1].value === master.variantProperties.Destination, label + ' selected destination')
    } else {
      const field = kit.findOne(n => n.type === 'INSTANCE' && n.name === 'Search Field')
      const text = field.findOne(n => n.type === 'TEXT' && n.name === 'Label')
      check(text.characters === (master.variantProperties.Input === 'Editing' ? '디자인' : '보관함에서 검색') &&
        text.blendMode === 'NORMAL' && text.fills[0].boundVariables?.color?.id === 'VariableID:97:259', label + ' rendered search text')
    }
    checks.push([label, glass])
  }
  try {
    for (const set of [tab, search]) {
      check(set.children.length === (set.id === tab.id ? 6 : 4), set.name + ' inventory')
      for (const m of set.children) {
        for (const scheme of ['Light', 'Dark']) {
          for (const coll of [appearance, apple]) stage.setExplicitVariableModeForCollection(coll, coll.modes.find(v => v.name === scheme).modeId)
          const i = m.createInstance()
          stage.appendChild(i)
          await inspect(i, m, set.name + ' / ' + m.name + ' / ' + scheme)
          i.remove()
        }
      }
    }
    for (const [phoneId, viewId, listId, barId, mainId] of [
      ['92:161', '92:177', '92:178', '92:220', '89:62'],
      ['92:282', '92:298', '92:299', '92:341', '89:264'],
      ['92:375', '92:391', '92:392', '92:434', '89:281']
    ]) {
      const [phone, view, list, bar, master] = await Promise.all([phoneId, viewId, listId, barId, mainId].map(id => figma.getNodeByIdAsync(id)))
      await inspect(bar, master, phone.name)
      check(bar.parent.id === phone.id && view.parent.id === phone.id && list.parent.id === view.id &&
        phone.children.indexOf(bar) > phone.children.indexOf(view) && view.overflowDirection === 'VERTICAL' &&
        list.height > view.height && list.paddingBottom >= bar.height && bar.y + bar.height === phone.height, phone.name + ' scroll and bottom clearance')
      check(inspectVisibleEffects(list, 'GLASS').length === 0, phone.name + ' content surface')
    }
    const plain = tab.children[0].createInstance()
    stage.appendChild(plain)
    const native = plain.children.find(n => n.type === 'INSTANCE' && n.visible)
    for (const layer of inspectVisibleEffects(native, 'GLASS')) {
      const node = await figma.getNodeByIdAsync(layer.id)
      node.effects = node.effects.filter(e => e.type !== 'GLASS')
    }
    check((await native.getMainComponentAsync()).parent.key === appleKeys[tab.id] &&
      inspectVisibleEffects(native, 'GLASS').length === 0, 'kit-connected missing-material control')
  } finally {
    stage.remove()
  }
  return { checks, failures }
}
