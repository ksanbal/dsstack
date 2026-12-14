// Load inspect-material.js first. Temporary instances require explicit opt-in.
async function verifyIosGlass({ testVariants = false } = {}) {
  if (typeof testVariants !== 'boolean') throw new Error('testVariants must be a boolean')
  const checks = [], failures = [], unverified = []
  const report = { scope: testVariants ? 'consumers and variants' : 'consumers', checks, failures, unverified }
  const tabs = {
    id: '89:260', key: '8a0971fcba9bff84ae4cc7c0ba92629764b3aa29',
    appleKey: '971f4862d60ea7fb60429ff57f4e51dc42758f6a', axis: 'Destination', choices: ['발견', '보관함', '설정']
  }
  const search = {
    id: '89:290', key: '7705c13e1144cc4e0ef2a3db4673971a4b7d4767',
    appleKey: 'c89c023d8dafc9e40e826f12778214d2db217534', axis: 'Input', choices: ['Idle', 'Editing']
  }
  const screens = [
    { phone: '92:161', view: '92:177', list: '92:178', bar: '92:220', master: '89:62',
      family: tabs, scheme: 'Light', choice: '발견', transparency: 'Standard' },
    { phone: '92:282', view: '92:298', list: '92:299', bar: '92:341', master: '89:264',
      family: search, scheme: 'Dark', choice: 'Idle', transparency: 'Standard' },
    { phone: '92:375', view: '92:391', list: '92:392', bar: '92:434', master: '89:281',
      family: search, scheme: 'Dark', choice: 'Idle', transparency: 'Reduced' }
  ]
  function check(ok, label) {
    if (!ok) failures.push(label)
    return ok
  }
  async function attempt(label, run) {
    try { await run() } catch (error) { unverified.push(label + ' / ' + String(error)) }
  }
  async function get(id) {
    const node = await figma.getNodeByIdAsync(id)
    if (!node) throw new Error('Missing node ' + id)
    return node
  }
  const collections = []
  const projectAppearance = 'VariableCollectionId:1:564'
  const appleAppearance = 'VariableCollectionId:d9db42662397f5caf86ba56aafe4ec7588c6e72d/13276:43'
  function mode(collection, scheme) {
    const item = collection.modes.find(m => m.name === scheme)
    if (!item) throw new Error('Missing mode ' + scheme + ' in ' + collection.id)
    return item.modeId
  }
  function visible(root, type, name) {
    return root.findAllWithCriteria({ types: [type] }).filter(n => n.name === name && effectiveOpacity(n) > 0)
  }
  function matchesGlass(state, count) {
    const expected = state.Transparency === 'Reduced' ? 0 : state.Input === 'Editing' ? 2 : 1
    return count === expected
  }
  async function inspect(instance, master, family, scheme, label) {
    if (!check(instance.type === 'INSTANCE' && master.type === 'COMPONENT' &&
      master.parent?.id === family.id && master.parent.key === family.key, label + ' project origin')) return
    const local = await instance.getMainComponentAsync()
    if (!local) throw new Error('Missing project master for ' + instance.id)
    if (!check(local.id === master.id && !local.remote, label + ' project origin')) return
    const state = master.variantProperties
    if (!check(family.choices.includes(state?.[family.axis]) &&
      ['Standard', 'Reduced'].includes(state.Transparency), label + ' variant')) return
    function checkMode(node) {
      // Project-bound labels expose the project collection. Their kit instances own the Apple mode.
      const required = collections.filter(c => node.type !== 'TEXT' || c.id === projectAppearance)
      check(required.every(c => node.resolvedVariableModes[c.id] === mode(c, scheme)),
        label + ' appearance mode ' + node.id)
    }
    checkMode(instance)
    const active = instance.children.filter(n => n.type === 'INSTANCE' && effectiveOpacity(n) > 0)
    if (!check(active.length === 1, label + ' one active appearance')) return
    const kit = active[0]
    checkMode(kit)
    const upstream = await kit.getMainComponentAsync()
    if (!upstream?.parent) throw new Error('Apple source unavailable for ' + kit.id)
    check(upstream.remote && upstream.parent.key === family.appleKey, label + ' Apple origin')
    const editing = state.Input === 'Editing'
    const type = family === tabs ? 'Default' : editing ? 'Search with Focus' : 'Search'
    check(kit.componentProperties.Type?.value === type, label + ' Apple variant')
    const glass = inspectVisibleEffects(kit, 'GLASS')
    check(matchesGlass(state, glass.length), label + ' visible glass')
    if (state.Transparency === 'Reduced') {
      const bgs = visible(kit, 'INSTANCE', 'BG')
      check(bgs.length === (editing ? 2 : 1), label + ' opaque backing count')
      for (const bg of bgs) {
        checkMode(bg)
        check(bg.children.every(n => !effectiveOpacity(n)) &&
          await hasOpaqueBoundFill(bg, 'VariableID:1:572'), label + ' opaque backing ' + bg.id)
      }
    }
    if (family === tabs) {
      const items = visible(kit, 'INSTANCE', 'Tab')
      const selected = items.filter(n => n.componentProperties.Selected?.value === 'True')
      if (selected.length === 1) checkMode(selected[0])
      const labels = selected.length === 1 ? visible(selected[0], 'TEXT', 'Label') : []
      if (labels.length === 1) checkMode(labels[0])
      check(items.length === 3 && labels.length === 1 && labels[0].characters === state.Destination &&
        Object.entries(selected[0].componentProperties).some(([k, p]) => k.startsWith('Label#') && p.value === state.Destination) &&
        await hasOpaqueBoundFill(labels[0], 'VariableID:92:562'), label + ' selected destination')
    } else {
      const fields = visible(kit, 'INSTANCE', 'Search Field')
      const field = fields.length === 1 ? fields[0] : null
      if (field) checkMode(field)
      const labels = field ? visible(field, 'TEXT', 'Label') : []
      const text = labels.length === 1 ? labels[0] : null
      if (text) checkMode(text)
      const props = field?.componentProperties
      const property = prefix => Object.entries(props ?? {}).find(([key]) => key.startsWith(prefix))?.[1]
      const placeholder = property('Placeholder#')
      check(text && props?.State?.value === (editing ? 'Value' : 'Placeholder') &&
        placeholder?.boundVariables?.value?.id === 'VariableID:101:2841' &&
        text.characters === (editing ? property('Value#') : placeholder)?.value &&
        text.characters === (editing ? '디자인' : '보관함에서 검색') && text.blendMode === 'NORMAL' &&
        await hasOpaqueBoundFill(text, 'VariableID:97:259'), label + ' search text')
    }
    checks.push([label, glass.length])
    return { kit, glass }
  }

  await attempt('Fixture', async () => {
    const page = await get('88:8356')
    if (page.type !== 'PAGE') throw new Error('Expected the product examples page')
    await figma.setCurrentPageAsync(page)
    for (const id of [projectAppearance, appleAppearance]) {
      const collection = await figma.variables.getVariableCollectionByIdAsync(id)
      if (!collection) throw new Error('Missing collection ' + id)
      collections.push(collection)
    }
  })
  if (unverified.length) return report
  for (const screen of screens) {
    await attempt(screen.phone, async () => {
      const [phone, view, list, bar, master] = await Promise.all([screen.phone, screen.view, screen.list, screen.bar, screen.master].map(get))
      check(master.type === 'COMPONENT' && master.variantProperties?.[screen.family.axis] === screen.choice &&
        master.variantProperties.Transparency === screen.transparency, phone.name + ' expected screen state')
      await inspect(bar, master, screen.family, screen.scheme, phone.name)
      check(effectiveOpacity(list) > 0 && bar.parent?.id === phone.id && view.parent?.id === phone.id && list.parent?.id === view.id &&
        phone.children.indexOf(bar) > phone.children.indexOf(view) && view.overflowDirection === 'VERTICAL' &&
        list.height > view.height && list.paddingBottom >= bar.height && bar.y + bar.height === phone.height,
        phone.name + ' scroll and bottom clearance')
      check(inspectVisibleEffects(list, 'GLASS').length === 0, phone.name + ' content surface')
    })
  }
  if (!testVariants) return report

  function verifyControl(kit, glass, state) {
    if (!check(glass.length === 1, 'control baseline')) return
    const layer = kit.id === glass[0].id ? kit : kit.findOne(n => n.id === glass[0].id)
    if (!layer) throw new Error('Missing GLASS layer on temporary instance')
    layer.effects = layer.effects.filter(e => e.type !== 'GLASS')
    const after = inspectVisibleEffects(kit, 'GLASS').length
    const rejected = !matchesGlass(state, after)
    report.control = { before: glass.length, after, rejected }
    check(after === 0 && rejected, 'kit-connected missing-material control')
  }

  async function verifyVariant(stage, master, family, scheme, label) {
    for (const c of collections) stage.setExplicitVariableModeForCollection(c, mode(c, scheme))
    const instance = master.createInstance()
    try {
      stage.appendChild(instance)
      const previousFailures = failures.length
      const result = await inspect(instance, master, family, scheme, label)
      if (family !== tabs || master.variantProperties.Transparency !== 'Standard' ||
          report.control || failures.length !== previousFailures || !result) return
      verifyControl(result.kit, result.glass, master.variantProperties)
      const source = await result.kit.getMainComponentAsync()
      check(source?.remote && source.parent?.key === tabs.appleKey, 'control retained Apple origin')
    } finally {
      instance.remove()
    }
  }

  await attempt('Variant matrix', async () => {
    const families = [tabs, search]
    const sets = await Promise.all(families.map(family => get(family.id)))
    for (const [index, set] of sets.entries()) {
      if (!check(set.type === 'COMPONENT_SET' && set.key === families[index].key, set.id + ' source')) return
    }
    const stage = figma.createFrame()
    try {
      for (const [index, set] of sets.entries()) {
        const family = families[index]
        const variants = set.children.filter(n => n.type === 'COMPONENT')
        const complete = family.choices.every(choice => ['Standard', 'Reduced'].every(transparency =>
          variants.some(v => v.variantProperties?.[family.axis] === choice && v.variantProperties.Transparency === transparency)))
        if (!check(complete && variants.length === family.choices.length * 2, set.name + ' inventory')) continue
        for (const master of variants) {
          for (const scheme of ['Light', 'Dark']) {
            const label = set.name + ' / ' + master.name + ' / ' + scheme
            await attempt(label, () => verifyVariant(stage, master, family, scheme, label))
          }
        }
      }
      check(report.control?.rejected, 'missing-material control did not reject a broken specimen')
    } finally {
      stage.remove()
    }
  })
  return report
}
