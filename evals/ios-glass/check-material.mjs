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
