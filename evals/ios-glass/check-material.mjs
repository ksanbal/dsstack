import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import vm from 'node:vm'

const path = new URL('../../skills/build-system/scripts/inspect-material.js', import.meta.url)
const inspect = vm.runInNewContext((await readFile(path, 'utf8')) + '\ninspectVisibleEffects')
const layer = { id: 'glass', name: 'Glass Effect', effects: [{ type: 'GLASS' }] }
const root = { children: [layer] }
assert.equal(inspect(root, 'GLASS')[0].id, 'glass')
for (const effect of [{ type: 'GLASS', visible: false }, { type: 'BACKGROUND_BLUR' }]) {
  assert.equal(inspect({ effects: [effect] }, 'GLASS').length, 0)
}
for (const hidden of [{ visible: false }, { opacity: 0 }]) {
  assert.equal(inspect({ ...hidden, children: [layer] }, 'GLASS').length, 0)
  assert.equal(inspect({ ...layer, parent: hidden }, 'GLASS').length, 0)
}
console.log('Visible material checks passed.')

const verifier = await readFile(new URL('verify-figma.js', import.meta.url), 'utf8')
const api = {}
const verify = vm.runInNewContext((await readFile(path, 'utf8')) + '\n' + verifier + '\nverifyIosGlass', { figma: api })
const colors = {
  'VariableID:1:572': [28, 28, 30],
  'VariableID:97:259': [255, 255, 255],
  'VariableID:92:562': [0, 91, 181]
}
const color = id => {
  const [r, g, b] = colors[id]
  return { r: r / 255, g: g / 255, b: b / 255 }
}
const paint = id => ({ type: 'SOLID', color: color(id), boundVariables: { color: { id } } })
const project = 'VariableCollectionId:1:564'
const apple = 'VariableCollectionId:d9db42662397f5caf86ba56aafe4ec7588c6e72d/13276:43'
const nodes = new Map()

function node(type, name, parent, id) {
  const n = { id, type, name, parent, children: [], visible: true, opacity: 1,
    get resolvedVariableModes() {
      const modes = this.modes ?? this.parent?.resolvedVariableModes
      return type === 'TEXT' ? { [project]: modes?.[project] } : modes
    },
    set resolvedVariableModes(value) { this.modes = value } }
  if (id) nodes.set(id, n)
  parent?.children.push(n)
  function all() { return n.children.flatMap(child => [child, ...child.descendants()]) }
  n.descendants = all
  n.findOne = predicate => all().find(predicate) ?? null
  n.findAllWithCriteria = ({ types }) => all().filter(n => types.includes(n.type))
  return n
}

function fixture() {
  nodes.clear()
  const page = node('PAGE', 'Examples', null, '88:8356')
  const tabs = node('COMPONENT_SET', 'dsstack/Primary tabs', null, '89:260')
  const search = node('COMPONENT_SET', 'dsstack/Library search', null, '89:290')
  tabs.key = '8a0971fcba9bff84ae4cc7c0ba92629764b3aa29'
  search.key = '7705c13e1144cc4e0ef2a3db4673971a4b7d4767'
  // Reduced deliberately comes first. Removing zero effects must never validate a control.
  for (const transparency of ['Reduced', 'Standard']) {
    for (const choice of ['발견', '보관함', '설정', 'Idle', 'Editing']) {
      const isTab = !['Idle', 'Editing'].includes(choice)
      const id = choice === '발견' && transparency === 'Standard' ? '89:62' :
        choice === 'Idle' ? (transparency === 'Reduced' ? '89:281' : '89:264') : choice + transparency
      const master = node('COMPONENT', choice + ' ' + transparency, isTab ? tabs : search, id)
      master.variantProperties = { Transparency: transparency, [isTab ? 'Destination' : 'Input']: choice }
      master.remote = false
      master.createInstance = () => {
        const instance = node('INSTANCE', master.parent.name)
        instance.getMainComponentAsync = async () => master
        instance.remove = () => { instance.removed = true }
        const kit = node('INSTANCE', 'Kit', instance)
        const key = isTab ? '971f4862d60ea7fb60429ff57f4e51dc42758f6a' : 'c89c023d8dafc9e40e826f12778214d2db217534'
        kit.getMainComponentAsync = async () => ({ remote: true, parent: { key, type: 'COMPONENT_SET' } })
        kit.componentProperties = { Type: { value: isTab ? 'Default' : choice === 'Idle' ? 'Search' : 'Search with Focus' } }
        for (let i = 0; i < (choice === 'Editing' ? 2 : 1); i++) {
          const bg = node('INSTANCE', 'BG', kit)
          if (transparency === 'Standard') {
            const glass = node('RECTANGLE', 'Glass', bg)
            glass.id = 'glass-' + i
            glass.effects = [{ type: 'GLASS' }]
          } else bg.fills = [paint('VariableID:1:572')]
        }
        if (isTab) {
          for (const name of ['발견', '보관함', '설정']) {
            const tab = node('INSTANCE', 'Tab', kit)
            tab.componentProperties = { Selected: { value: name === choice ? 'True' : 'False' }, 'Label#1': { value: name } }
            const label = node('TEXT', 'Label', tab)
            label.characters = name
            label.fills = [paint('VariableID:92:562')]
          }
        } else {
          const field = node('INSTANCE', 'Search Field', kit)
          field.componentProperties = {
            'Placeholder#1': { value: '보관함에서 검색', boundVariables: { value: { id: 'VariableID:101:2841' } } },
            'Value#1': { value: '디자인' }, State: { value: choice === 'Idle' ? 'Placeholder' : 'Value' }
          }
          const label = node('TEXT', 'Label', field)
          label.characters = choice === 'Idle' ? '보관함에서 검색' : '디자인'
          label.blendMode = 'NORMAL'
          label.fills = [paint('VariableID:97:259')]
        }
        return instance
      }
    }
  }
  for (const [phoneId, viewId, listId, barId, masterId, scheme] of [
    ['92:161', '92:177', '92:178', '92:220', '89:62', 'Light'],
    ['92:282', '92:298', '92:299', '92:341', '89:264', 'Dark'],
    ['92:375', '92:391', '92:392', '92:434', '89:281', 'Dark']
  ]) {
    const phone = node('FRAME', phoneId, page, phoneId)
    const view = node('FRAME', 'View', phone, viewId)
    const list = node('FRAME', 'List', view, listId)
    const bar = nodes.get(masterId).createInstance()
    nodes.set(barId, bar)
    phone.children.push(bar)
    phone.height = 800
    Object.assign(view, { height: 600, overflowDirection: 'VERTICAL' })
    Object.assign(list, { height: 900, paddingBottom: 100 })
    Object.assign(bar, { id: barId, parent: phone, y: 700, height: 100,
      resolvedVariableModes: { [project]: scheme, [apple]: scheme } })
  }
  const stage = { modes: {}, removed: false, created: false,
    setExplicitVariableModeForCollection(collection, mode) { this.modes[collection.id] = mode },
    appendChild(n) { n.resolvedVariableModes = { ...this.modes }; n.parent = this },
    remove() { this.removed = true } }
  Object.assign(api, {
    getNodeByIdAsync: async id => nodes.get(id),
    setCurrentPageAsync: async p => { api.currentPage = p },
    createFrame() { stage.created = true; return stage },
    variables: {
      getVariableCollectionByIdAsync: async id => ({ id, modes: ['Light', 'Dark'].map(name => ({ name, modeId: name })) }),
      getVariableByIdAsync: async id => ({ resolveForConsumer: () => id === 'VariableID:101:2841'
        ? { resolvedType: 'STRING', value: '보관함에서 검색' }
        : { resolvedType: 'COLOR', value: { ...color(id), a: 1 } } })
    }
  })
  const bar = nodes.get('92:434')
  const kit = bar.children[0]
  return { stage, tabs, search, bar, kit, bg: kit.findOne(n => n.name === 'BG'),
    text: kit.findOne(n => n.name === 'Label'), field: kit.findOne(n => n.name === 'Search Field') }
}

const { stage } = fixture()
await assert.rejects(verify({ testVariants: 'false' }), /boolean/)
const screens = await verify()
assert.equal(stage.created, false, 'default verification must not edit the file')
assert.equal(screens.checks.length, 3)
assert.equal(screens.failures.length, 0, screens.failures.join(', '))
assert.equal(screens.unverified.length, 0, screens.unverified.join(', '))
const full = await verify({ testVariants: true })
assert.equal(full.checks.length, 23)
assert.equal(full.failures.length, 0, full.failures.join(', '))
assert.equal(full.unverified.length, 0, full.unverified.join(', '))
assert.equal(full.control.before, 1)
assert.equal(full.control.after, 0)
assert.equal(full.control.rejected, true)
assert.equal(stage.removed, true)
const unrelated = fixture()
unrelated.tabs.key = 'wrong'
unrelated.search.key = 'wrong'
assert.ok((await verify({ testVariants: true })).failures.length)
assert.equal(unrelated.stage.created, false, 'do not create a stage for unrelated sources')

const badCases = [
  ['invisible BG', ({ bg }) => { bg.opacity = 0 }, 'opaque backing'],
  ['transparent ancestor', ({ kit }) => { kit.opacity = 0.5 }, 'opaque backing'],
  ['translucent fill', ({ bg }) => { bg.fills[0].opacity = 0.8 }, 'opaque backing'],
  ['wrong resolved alpha', () => {
    const get = api.variables.getVariableByIdAsync
    api.variables.getVariableByIdAsync = async id => id !== 'VariableID:1:572' ? get(id) :
      { resolveForConsumer: () => ({ resolvedType: 'COLOR', value: { ...color(id), a: 0.4 } }) }
  }, 'opaque backing'],
  ['missing BG', ({ bg }) => { bg.name = 'Other' }, 'opaque backing'],
  ['hidden label', ({ text }) => { text.visible = false }, 'search text'],
  ['invisible field', ({ field }) => { field.opacity = 0 }, 'search text'],
  ['wrong text', ({ text }) => { text.characters = 'Placeholder' }, 'search text'],
  ['same value literal', ({ text }) => { delete text.fills[0].boundVariables }, 'search text'],
  ['unbound placeholder', ({ field }) => { delete field.componentProperties['Placeholder#1'].boundVariables }, 'search text'],
  ['stale property', ({ field }) => { field.componentProperties['Placeholder#1'].value = 'Stale' }, 'search text'],
  ['hidden content', () => { nodes.get('92:392').visible = false }, 'scroll and bottom clearance'],
  ['wrong screen variant', () => { nodes.get('89:281').variantProperties.Input = 'Editing' }, 'expected screen state'],
  ['hidden paint', ({ text }) => { text.fills[0].visible = false }, 'search text'],
  ['missing fill', ({ text }) => { text.fills = [] }, 'search text'],
  ['wrong actual color', ({ text }) => { text.fills[0].color.r = 0 }, 'search text'],
  ['wrong mode', ({ bar }) => { bar.resolvedVariableModes[apple] = 'Light' }, 'appearance mode'],
  ['field overrides the Apple mode', ({ field }) => {
    field.resolvedVariableModes = { ...field.resolvedVariableModes, [apple]: 'Light' }
  }, 'appearance mode'],
  ['label overrides the parent mode', ({ text }) => {
    text.resolvedVariableModes = { ...text.resolvedVariableModes, [project]: 'Light' }
  }, 'appearance mode'],
  ['wrong family', ({ kit }) => { kit.getMainComponentAsync = async () => ({ remote: true, parent: { key: 'other' } }) }, 'Apple origin'],
  ['no active kit', ({ kit }) => { kit.visible = false }, 'one active appearance'],
  ['multiple active kits', ({ bar, kit }) => { bar.children.push(kit) }, 'one active appearance'],
  ['detached bar', ({ bar }) => { bar.type = 'FRAME' }, 'project origin'],
  ['missing material', () => { nodes.get('92:341').findOne(n => n.name === 'Glass').effects = [] }, 'visible glass'],
  ['hidden selected tab', () => { nodes.get('92:220').findOne(n => n.name === 'Tab').visible = false }, 'selected destination']
]
for (const [name, change, expected] of badCases) {
  change(fixture())
  const result = await verify()
  assert.ok(result.failures.some(f => f.includes(expected)), name + ': ' + JSON.stringify(result))
}
fixture()
nodes.delete('92:220')
const missing = await verify()
assert.ok(missing.unverified.some(f => f.includes('92:220')))
assert.equal(missing.checks.length, 2, 'one missing screen must not suppress the others')
const broken = fixture()
broken.tabs.children.forEach(m => { m.variantProperties.Transparency = 'Reduced' })
const noStandard = await verify({ testVariants: true })
assert.ok(noStandard.failures.some(f => f.includes('inventory')))
assert.ok(!noStandard.control?.rejected)
const denied = fixture()
denied.search.children[0].createInstance = () => { throw new Error('denied') }
const interrupted = await verify({ testVariants: true })
assert.ok(interrupted.unverified.some(f => f.includes('denied')))
assert.ok(denied.stage.removed)
console.log('iOS fixtures passed, including ' + badCases.length + ' broken consumer states and cleanup checks.')
