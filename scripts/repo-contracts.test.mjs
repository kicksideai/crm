// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Rules of this repository. The rules that every repository keeps are in kicksideai/.github, actions/repo-rules.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'
import { checkRepoModuleReadmes, validateModuleReadme } from './module-readmes.mjs'

const url = path => new URL(`../${path}`, import.meta.url)
const load = path => parse(readFileSync(url(path), 'utf8'), { version: '1.1', maxAliasCount: -1 })

test('CRM depends on Blocks and on neither Workflows nor Automation', () => {
  const components = load('src/_index.yaml').entries.filter(entry => entry.kind === 'ns.dependency').map(entry => entry.component)
  assert.ok(components.includes('kickside/blocks'), 'src/_index.yaml lacks kickside/blocks')
  assert.deepEqual(components.filter(name => ['kickside/workflows', 'kickside/automation'].includes(name)), [])
})

test('the namespace of a source folder ends with its name and src root holds only canonical files', () => {
  const allowedRoot = new Set(['_index.yaml', 'README.md', 'consts.lua', 'types.lua', 'crm.lua'])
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

test('module README guard rejects missing, traversing, empty, or dev-stub Hub READMEs', () => {
  assert.ok(validateModuleReadme({ modulePath: '.', definitionFile: 'src/_index.yaml', readmeDecl: undefined, readmeFile: 'src/README.md', readmeContent: '# CRM\n' + 'x'.repeat(100) }).length > 0)
  assert.ok(validateModuleReadme({ modulePath: '.', definitionFile: 'src/_index.yaml', readmeDecl: 'file://../README.md', readmeFile: 'src/README.md', readmeContent: '# CRM\n' + 'x'.repeat(100) }).length > 0)
  assert.ok(validateModuleReadme({ modulePath: '.', definitionFile: 'src/_index.yaml', readmeDecl: 'file://README.md', readmeFile: 'src/README.md', readmeContent: null }).length > 0)
  assert.ok(validateModuleReadme({ modulePath: '.', definitionFile: 'src/_index.yaml', readmeDecl: 'file://README.md', readmeFile: 'src/README.md', readmeContent: '# CRM source\n\nSee the package README for installation and usage across hosts.' }).length > 0)
  assert.deepEqual(validateModuleReadme({ modulePath: '.', definitionFile: 'src/_index.yaml', readmeDecl: 'file://README.md', readmeFile: 'src/README.md', readmeContent: '# KickSide CRM\n\nUser-facing overview of what this module provides and how to install it.' }), [])
})

test('every published module declares and ships a non-empty user-facing Hub README', () => {
  const root = fileURLToPath(new URL('..', import.meta.url))
  const findings = checkRepoModuleReadmes(root, { parseYaml: text => parse(text, { version: '1.1', maxAliasCount: -1 }) })
  assert.deepEqual(findings, [])
})

test('module source contains no hardcoded app:* defaults or targets and target_db binds every migration', () => {
  const collectYamlFiles = (dir, out = []) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = new URL(entry.name + (entry.isDirectory() ? '/' : ''), dir)
      if (entry.isDirectory()) collectYamlFiles(full, out)
      else if (entry.name === '_index.yaml') out.push(full)
    }
    return out
  }
  const srcRoot = url('src/')
  const appRefs = []
  for (const file of collectYamlFiles(srcRoot)) {
    const content = readFileSync(file, 'utf8')
    const lines = content.split('\n')
    lines.forEach((line, idx) => {
      if (line.trim().startsWith('#')) return
      if (/\bapp(?:\.[a-z0-9_]+)?:/i.test(line)) {
        appRefs.push(`${file.pathname.split('/src/')[1]}:${idx + 1}: ${line.trim()}`)
      }
    })
  }
  assert.deepEqual(appRefs, [])

  const rootManifest = load('src/_index.yaml')
  const targetDb = rootManifest.entries.find(e => e.name === 'target_db' && e.kind === 'ns.requirement')
  assert.ok(targetDb, 'kickside.crm:target_db requirement must exist')
  const targeted = new Set((targetDb.targets || []).map(t => `${t.entry}::${t.path}`))
  const migrations = load('src/migrations/_index.yaml').entries.filter(e => e.meta?.type === 'migration')
  assert.ok(migrations.length > 0)
  for (const m of migrations) {
    assert.ok(targeted.has(`kickside.crm.migrations:${m.name}::.meta.target_db`),
      `migration kickside.crm.migrations:${m.name} must be targeted by kickside.crm:target_db`)
  }
})

test('time limits on cluster jobs cover every step and leave the wait for a machine out', () => {
  for (const [file, limits] of Object.entries({ ci: { modules: 30 }, release: { 'release-please': 10 } })) {
    const workflow = load(`.github/workflows/${file}.yml`)
    const cluster = Object.entries(workflow.jobs).filter(([, job]) => String(job['runs-on'] ?? '').includes('kickside-k3s'))
    assert.deepEqual(cluster.map(([name]) => name).sort(), Object.keys(limits).sort(), file)
    for (const [name, job] of cluster) {
      assert.equal(job['timeout-minutes'], undefined, `${file} ${name}`)
      for (const step of job.steps) {
        assert.equal(step['timeout-minutes'], limits[name], `${file} ${name}: ${step.name ?? step.uses ?? step.id}`)
      }
    }
  }
})
