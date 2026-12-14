import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = file => readFileSync(join(root, file), 'utf8').replaceAll('\r\n', '\n')
const manifest = file => JSON.parse(read(file))
const skills = readdirSync(join(root, 'skills'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name)

test('all manifests identify the same release', () => {
  const portable = manifest('plugin.json')
  const claude = manifest('.claude-plugin/plugin.json')
  const marketplace = manifest('.claude-plugin/marketplace.json')
  assert.equal(marketplace.name, 'dsstack')
  assert.equal(marketplace.plugins.length, 1)
  assert.equal(marketplace.plugins[0].source, './')
  assert.match(portable.version, /^\d+\.\d+\.\d+$/)
  for (const plugin of [portable, claude, marketplace.plugins[0]]) {
    assert.equal(plugin.name, 'dsstack')
    assert.equal(plugin.version, portable.version)
  }
})

test('every skill has a stable name, description and help entry', () => {
  const help = read('skills/help/SKILL.md')
  const listed = [...help.matchAll(/\]\(\.\.\/([\w-]+)\/SKILL\.md\)/g)].map(m => m[1])
  assert.deepEqual(listed.sort(), skills.sort())
  for (const name of skills) {
    const file = 'skills/' + name + '/SKILL.md'
    const header = read(file).match(/^---\n([\s\S]*?)\n---\n/)?.[1]
    assert.equal(header?.match(/^name: (.+)$/m)?.[1], name, file)
    assert.match(header, /^description: \S.+$/m, file)
  }
})

test('links and heading anchors resolve, including from the standalone skills directory', () => {
  const files = ['README.md']
  for (const dir of ['skills', 'demos', 'evals']) {
    for (const entry of readdirSync(join(root, dir), { recursive: true })) files.push(join(dir, entry))
  }
  for (const file of files) {
    if (!file.endsWith('.md')) continue
    const content = read(file).replace(/^```.*?^```/gms, '')
    for (const [, link] of content.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^[a-z]+:/i.test(link)) continue
      const [path, anchor] = link.split('#')
      const dest = path ? join(dirname(file), decodeURIComponent(path)) : file
      const message = file + ' → ' + link
      assert.ok(resolve(root, dest).startsWith(root) && statSync(join(root, dest), { throwIfNoEntry: false })?.isFile(), message)
      if (file.startsWith('skills' + sep)) assert.ok(resolve(root, dest).startsWith(join(root, 'skills') + sep), message)
      if (!anchor) continue
      const headings = [...read(dest).matchAll(/^#+ (.+)$/gm)].map(m =>
        m[1].toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-'))
      assert.ok(headings.includes(decodeURIComponent(anchor)), message)
    }
  }
})
