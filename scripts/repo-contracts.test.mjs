// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Rules of this repository. The rules that every repository keeps are in kicksideai/.github, actions/repo-rules.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { parse } from 'yaml'

const url = path => new URL(`../${path}`, import.meta.url)
const load = path => parse(readFileSync(url(path), 'utf8'), { version: '1.1', maxAliasCount: -1 })

test('CRM depends on Blocks and on neither Workflows nor Automation', () => {
  const components = load('src/_index.yaml').entries.filter(entry => entry.kind === 'ns.dependency').map(entry => entry.component)
  assert.ok(components.includes('kickside/blocks'), 'src/_index.yaml lacks kickside/blocks')
  assert.deepEqual(components.filter(name => ['kickside/workflows', 'kickside/automation'].includes(name)), [])
})

test('the namespace of a source folder ends with its name and src root holds only canonical files', () => {
  const allowedRoot = new Set(['_index.yaml', 'consts.lua', 'types.lua', 'crm.lua'])
  const unexpectedRoot = readdirSync(url('src'), { withFileTypes: true })
    .filter(item => item.isFile() && !allowedRoot.has(item.name))
    .map(item => item.name).sort()
  assert.deepEqual(unexpectedRoot, [])
  const folders = readdirSync(url('src'), { withFileTypes: true })
    .filter(item => item.isDirectory() && existsSync(url(`src/${item.name}/_index.yaml`)))
  assert.ok(folders.length > 0)
  const wrong = folders.map(({ name }) => [name, load(`src/${name}/_index.yaml`).namespace])
    .filter(([name, namespace]) => namespace !== `kickside.crm.${name}`)
  assert.deepEqual(wrong, [])
})
