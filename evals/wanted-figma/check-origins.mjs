import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import vm from 'node:vm'

const script = new URL('../../skills/build-system/scripts/inspect-origin.js', import.meta.url)
const figma = { skipInvisibleInstanceChildren: true }
const { inspectOrigin, readInstanceOrigins, compareInstanceOrigins } = vm.runInNewContext(
  await readFile(script, 'utf8') + '\n({ inspectOrigin, readInstanceOrigins, compareInstanceOrigins })', { figma })

function fixture(prefix) {
  let index = 0
  function add(parent, type, name) {
    const id = prefix + ':' + index++
    const node = { type, name, id, key: 'key-' + id, parent, children: [], remote: false }
    parent?.children.push(node)
    return node
  }
  const doc = add(null, 'DOCUMENT', prefix)
  const assets = add(doc, 'PAGE', 'Components')
  const family = () => add(add(assets, 'COMPONENT_SET', 'Button'), 'COMPONENT', 'State=Default')
  const first = family(), second = family()
  const page = add(doc, 'PAGE', 'Guide')
  const guide = add(add(page, 'FRAME', 'Example'), 'INSTANCE', 'Button')
  const slot = add(guide, 'INSTANCE', 'Icon')
  slot.visible = false
  guide.getMainComponentAsync = async () => first
  slot.getMainComponentAsync = async () => ({ remote: true, key: 'upstream' })
  page.findAllWithCriteria = () => {
    assert.equal(figma.skipInvisibleInstanceChildren, false)
    return [guide, slot].filter(n => n.type === 'INSTANCE')
  }
  return { page, guide, slot, first, second, assets }
}

async function read(f, extensions = [], offset = 0, limit = 100) {
  figma.currentPage = f.page
  const result = await readInstanceOrigins(f.page, extensions, offset, limit)
  assert.equal(figma.skipInvisibleInstanceChildren, true)
  return result
}

const source = fixture('10'), target = fixture('20')
const baseline = await read(source)
assert.equal(baseline.total, 2)
assert.equal(compareInstanceOrigins(baseline, await read(target)).status, 'passed')
const extension = { id: 'extra', name: 'Project', type: 'FRAME' }
target.assets.children.unshift(extension)
assert.equal(compareInstanceOrigins(baseline, await read(target)).status, 'failed')
assert.equal(compareInstanceOrigins(baseline, await read(target, ['extra'])).status, 'passed')
target.assets.children.shift()
target.guide.getMainComponentAsync = async () => target.second
assert.equal(compareInstanceOrigins(baseline, await read(target)).status, 'failed', 'same name, wrong local master')
target.guide.getMainComponentAsync = async () => target.first
target.slot.getMainComponentAsync = async () => ({ remote: true, key: 'wrong' })
assert.equal(compareInstanceOrigins(baseline, await read(target)).status, 'failed', 'hidden slot changed')
target.slot.getMainComponentAsync = async () => null
const missing = await read(target)
assert.equal(compareInstanceOrigins(missing, missing).status, 'unverified')
target.slot.getMainComponentAsync = async () => ({ remote: false, key: 'upstream', parent: null })
const orphan = await read(target)
assert.equal(orphan.rows[1].unmappedLocalKey, 'upstream')
assert.equal(compareInstanceOrigins(baseline, orphan).status, 'unverified')
const malformed = { ...baseline, rows: [{}, {}] }
assert.equal(compareInstanceOrigins(malformed, malformed).status, 'unverified')
target.slot.getMainComponentAsync = async () => { throw new Error('restricted') }
assert.equal(compareInstanceOrigins(baseline, await read(target)).status, 'unverified')
target.guide.type = 'FRAME'
assert.equal(compareInstanceOrigins(baseline, await read(target)).status, 'failed', 'detached instance')
const start = await read(source, [], 0, 1)
const end = await read(source, [], 1, 1)
assert.equal(start.total, 2)
assert.equal(compareInstanceOrigins(start, end).status, 'unverified')
assert.equal(compareInstanceOrigins(start, start).status, 'passed')
assert.deepEqual([...start.rows, ...end.rows], [...baseline.rows])
await assert.rejects(read(source, [], 0, 0), /limit/)
await assert.rejects(readInstanceOrigins(target.page), /active page/)
source.page.findAllWithCriteria = () => { throw new Error('unavailable') }
await assert.rejects(read(source), /unavailable/)
assert.equal(figma.skipInvisibleInstanceChildren, true)

figma.getNodeByIdAsync = async id => [source.guide, source.slot, target.guide].find(n => n.id === id)
const status = async (...args) => (await inspectOrigin(...args)).status
assert.equal(await status(source.guide.id, source.first.key), 'passed')
assert.equal(await status(source.guide.id, source.first.parent.key), 'passed')
assert.equal(await status(source.guide.id, source.second.parent.key), 'failed')
assert.equal(await status(source.guide.id, source.first.key, true), 'failed')
assert.equal(await status(source.slot.id, 'upstream', true), 'passed')
assert.equal(await status(source.slot.id, 'unknown-family', true), 'unverified')
assert.equal(await status(target.guide.id, source.first.key), 'failed')
assert.equal(await status('missing', source.first.key), 'unverified')
await assert.rejects(inspectOrigin('missing', ''), /key/)
console.log('Guide placements, nested sources and consumer origin checks passed.')
