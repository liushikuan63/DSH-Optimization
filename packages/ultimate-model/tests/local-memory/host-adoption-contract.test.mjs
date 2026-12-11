import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
import { fixture } from './store-fixtures.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const require = createRequire(import.meta.url)
const yaml = require(path.join(root, 'vendor/js-yaml.js'))
const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const patch = yaml.load(fs.readFileSync(path.join(root, 'cordis.patch.yml'), 'utf8'))
const row = patch[0].insert.find(entry => entry.id === 'ultimate-model-local-memory')

test('official bundle composition exposes a disabled-by-default local-memory entry and package export', () => {
  assert.ok(row, 'Cordis patch must declare the optional component')
  assert.equal(row.name, '@local/ultimate-model/local-memory')
  assert.equal(row.disabled, true, 'the manager must not enable local knowledge implicitly')
  assert.equal(row.config.enabled, true, 'manager activation loads the plugin configuration')
  assert.equal(packageJson.exports['./local-memory'], './plugins/local-memory/index.mjs')
  assert.ok(fs.statSync(path.join(root, packageJson.exports['./local-memory'])).isFile())
})
test('the package-exported Host entry registers the actual read tool and remains inert after unload', async t => {
  const f = await fixture(t)
  const modulePath = pathToFileURL(path.join(root, packageJson.exports['./local-memory']))
  const { apply, TOOL_NAME } = await import(modulePath)
  const tools = new Map(), prompts = new Map(), listeners = new Map(), disposers = []
  const id = 'local-memory-host-entry-contract'
  const session = { id, header: { id, cwd: f.root }, seq: 0 }
  const agent = { id, session, ctx: {} }
  const services = { agents: { get: key => key === id ? agent : undefined } }
  const ctx = {
    get: name => services[name],
    tools: { register(tool) { tools.set(tool.name, tool); return () => tools.delete(tool.name) } },
    systemPrompt: { section(section) { prompts.set(section.name, section); return () => prompts.delete(section.name) } },
    on(name, listener) { const list = listeners.get(name) || new Set(); list.add(listener); listeners.set(name, list); return () => list.delete(listener) },
    effect(factory) { const dispose = factory(); disposers.push(dispose); return dispose },
  }
  apply(ctx, row.config)
  assert.deepEqual([...tools.keys()], [TOOL_NAME])
  assert.equal(prompts.size, 1)
  const result = await tools.get(TOOL_NAME).execute(
    { request: JSON.stringify({ action: 'health' }) },
    { agent, signal: new AbortController().signal },
  )
  assert.equal(result.exists, false)
  assert.equal(fs.existsSync(path.join(f.root, '.dsh')), false, 'health must not create local-memory storage')
  for (const dispose of disposers.toReversed()) dispose()
  assert.equal(tools.size, 0)
  assert.equal(prompts.size, 0)
})
