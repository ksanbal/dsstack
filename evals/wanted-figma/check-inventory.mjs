import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import vm from 'node:vm'

const script = new URL('../../skills/build-system/scripts/read-page-inventory.js', import.meta.url)
const readInventory = vm.runInNewContext((await readFile(script, 'utf8')) + '\nreadPageInventory')

function fixture(prefix, label = 'Save') {
  const node = (type, name, children = []) => {
    const result = { type, name, children }
    for (const child of children) child.parent = result
    return result
  }
  const variant = () => node('COMPONENT', 'State=On')
  const family = () => {
    const set = node('COMPONENT_SET', 'Action', [variant()])
    set.componentPropertyDefinitions = {
      ['Label#' + prefix + ':1']: { type: 'TEXT', defaultValue: label }
    }
    return set
  }
  const page = node('PAGE', 'Components', [family(), family(), node('INSTANCE', 'Guide', [family()])])
  page.loadAsync = async () => {}
  return page
}

const reference = await readInventory(fixture('10'))
const target = fixture('20')
assert.deepEqual(await readInventory(target), reference)
assert.equal(reference.assets.length, 4)
assert.notDeepEqual(reference.assets[0].path, reference.assets[2].path)
assert.notDeepEqual(await readInventory(fixture('20', 'Cancel')), reference)
target.children.unshift({ id: 'extension', type: 'FRAME', name: 'iOS 27', children: [] })
assert.notDeepEqual(await readInventory(target), reference)
assert.deepEqual(await readInventory(target, ['extension']), reference)
target.children[1].children.length = 0
assert.notDeepEqual(await readInventory(target, ['extension']), reference)

const guide = { type: 'FRAME', name: 'Guide', children: [{ type: 'INSTANCE', name: 'Action', children: [] }] }
const nested = fixture('10')
nested.children.push(guide)
const attached = await readInventory(nested)
guide.children[0].type = 'FRAME'
assert.notDeepEqual(await readInventory(nested), attached, 'a detached guide must change the inventory')
console.log('Page inventory checks passed.')
