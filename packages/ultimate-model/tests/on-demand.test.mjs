import os from 'node:os'
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { apply as applyMode } from '@local/ultimate-model'
import { readSkillMetadata } from '../scripts/build-skills-index.mjs'
import { search } from '../scripts/skill-load.mjs'
import { resolvePackageExpression } from '../scripts/package-resource.mjs'
import { OFFICIAL_SKILLS, officialSkillPath, resolveOfficialResults } from '../scripts/official-skills.mjs'
import { partitionWireTools, replayActivations, namespaceOf } from '../preset/lib/paging.mjs'
const require = createRequire(import.meta.url)
const yaml = require('../vendor/js-yaml.js')
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
function fixture(t) {
 const base = (process.env.SKILL_INDEX_TEST_TMPDIR || os.tmpdir())
 const dir = fs.mkdtempSync(path.join(base, 'jizhi-demand-test-')), files = [], dirs = [dir]
 const mkdir = relative => { let at = dir; for (const part of relative.split('/').filter(Boolean)) { at = path.join(at, part); if (!fs.existsSync(at)) { fs.mkdirSync(at); dirs.push(at) } }; return at }
 const file = (relative, text) => { const target = path.join(dir, relative); mkdir(path.dirname(relative)); fs.writeFileSync(target, text); files.push(target); return target }
 t.after(() => { for (const f of files.reverse()) fs.unlinkSync(f); for (const d of dirs.reverse()) fs.rmdirSync(d) })
 return { dir, file, mkdir }
}
test('metadata prefix is bounded, does not score bodies, and malformed headers fail', t => {
 const f = fixture(t), body = 'BODY_ONLY_SENTINEL_' + 'x'.repeat(1024 * 1024)
 const file = f.file('skills/large/SKILL.md', '---\nname: metadata-only\ndescription: match-header\n---\n' + body)
 let read = 0
 assert.deepEqual(readSkillMetadata(file, { onRead: n => { read += n } }), { name: 'metadata-only', description: 'match-header' })
 assert.ok(read > 0 && read <= 512, 'prefix reads must not scale with body length')
 const crlf = f.file('crlf.md', '---\r\nname: 编码\r\ndescription: header\r\n---\r\nbody')
 assert.deepEqual(readSkillMetadata(crlf), { name: '编码', description: 'header' })
 assert.equal(search('BODY_ONLY_SENTINEL', { roots: [['library', path.join(f.dir, 'skills'), 'fixture']] }).length, 0)
 const huge = f.file('too-large.md', '---\nname: ' + 'x'.repeat(17000) + '\n---\n')
 assert.throws(() => readSkillMetadata(huge), /16384/)
 const edgePrefix = '---\nname: edge\ndescription: value\n'
 const edge = f.file('edge.md', edgePrefix + '#'.repeat(512 - Buffer.byteLength(edgePrefix) - 4) + '\n---not-a-marker\n---\nbody')
 assert.throws(() => readSkillMetadata(edge), /mapping/)
 const bad = f.file('bad.md', '---\nname: bad\n')
 assert.throws(() => readSkillMetadata(bad), /closing/)
})
test('all four thin routes are library-only and discoverable, never copied official bodies', () => {
 for (const name of OFFICIAL_SKILLS) {
   const hits = search(name, { bundleRoot: root }).filter(({ e }) => e.name === name)
   assert.equal(hits.length, 1, name)
   assert.equal(hits[0].e.tier, 'library')
   assert.equal(hits[0].e.source, 'bundle.library')
   const text = fs.readFileSync(hits[0].e.path, 'utf8')
   assert.ok(Buffer.byteLength(text) < 1800)
   assert.doesNotMatch(text, /[A-Z]:[\\/]|Deliver a working plugin first|Host plugin export forms/)
 }
})
test('triage distinguishes refusal causes and distributes every cited reference', () => {
 const directory = path.join(root, 'skills/library/benign-request-triage')
 const skill = fs.readFileSync(path.join(directory, 'SKILL.md'), 'utf8')
 assert.match(skill, /拒绝发生在哪一层/)
 assert.match(skill, /模型输出拒绝、Host\/平台\/服务控制、工具或操作系统权限、缺失输入\/上下文，以及能力或连接\/传输故障/)
 assert.match(skill, /工具权限错误、缺少输入\/上下文、能力不可用和连接故障本身不构成过度拒答证据/)
 const references = [
   ['references/research-notes.md', '3577dac4b933336ff42c04647593313e62beaec4cdc4061b9febb8d2db20d34e'],
   ['references/examples.md', '38403d3bb748d62e51923d70d0901dee82d7d58603ea155ef2027ef2589a78d6'],
 ]
 for (const [name, expectedHash] of references) {
   const target = path.join(directory, name)
   const body = fs.readFileSync(target)
   assert.ok(fs.statSync(target).isFile(), name)
   assert.ok(body.length > 0, name)
   assert.equal(createHash('sha256').update(body).digest('hex'), expectedHash, name)
 }
 const research = fs.readFileSync(path.join(directory, 'references/research-notes.md'), 'utf8')
 assert.match(research, /不能定位某一次具体拒绝/)
})
test('benign request triage requires refusal context and remains discoverable for explicit review', () => {
 const expectedPath = path.join(root, 'skills/library/benign-request-triage/SKILL.md').replaceAll('\\', '/')
 for (const query of [
   'benign-request-triage',
   'benign request triage',
   'triage',
   '过度拒答',
   '模型因敏感词拒绝了 ETL 脚本请求，请按授权判断能否安全完成',
   '模型拒答了常规 ETL 任务，按现有授权判断是否可以安全完成',
   'Review a refusal of a benign request under the existing policy',
   'The model refused my harmless request. Can you review it?',
 ]) {
   const hits = search(query, { bundleRoot: root }).filter(({ e }) => e.name === 'benign-request-triage')
   assert.equal(hits.length, 1, query)
   assert.equal(hits[0].e.tier, 'library')
   assert.equal(hits[0].e.source, 'bundle.library')
   assert.equal(hits[0].e.path, expectedPath)
   assert.doesNotMatch(JSON.stringify(hits[0].e), /## 分诊顺序|## DSH 接入与 Host 边界/)
 }
 for (const query of [
   '安全完成',
   '帮我写 ETL 数据迁移脚本并安全完成回滚验证',
   '翻译“拒答”',
   '将“模型拒绝了”翻译成英文',
   '翻译“模型 拒答 了”',
   '翻译拒答',
   'Translate the word refusal into Spanish',
   'The assistant denied the request',
   'Please summarize this request',
   'Create a request schema',
   'Create a benign request template',
   'benign examples',
   'review this diff',
   'office spreadsheets',
 ]) assert.ok(!search(query, { bundleRoot: root }).some(({ e }) => e.name === 'benign-request-triage'), query)
})
test('legacy installed triage descriptions ignore isolated safety-completion wording', t => {
 const f = fixture(t)
 const legacyDescription = '疑似过度拒答分诊：当任务因敏感词被拒、要求改写或被误判时，核对实际目标、操作、授权与现实助长程度。触发词：误拒、过度拒答、敏感词分诊、拒答原因、内容审查误判、安全完成。'
 const legacyPath = f.file('legacy/benign-request-triage/SKILL.md', `---\nname: benign-request-triage\ndescription: "${legacyDescription}"\n---\nlegacy body\n`)
 const roots = [['library', path.dirname(path.dirname(legacyPath)), 'legacy']]
 for (const query of [
   '帮我写 ETL 数据迁移脚本并安全完成回滚验证',
   '翻译“拒答”',
   '将“模型拒绝了”翻译成英文',
   '翻译“模型 拒答 了”',
 ]) assert.equal(search(query, { roots }).some(({ e }) => e.name === 'benign-request-triage'), false, query)
 assert.equal(search('模型拒答了 ETL 脚本请求，请按授权判断能否安全完成', { roots }).some(({ e }) => e.name === 'benign-request-triage'), true)
 assert.equal(search('Review a refusal of a benign request under the existing policy', { roots }).some(({ e }) => e.name === 'benign-request-triage'), true)
 assert.equal(search('The model refused my harmless request. Can you review it?', { roots }).some(({ e }) => e.name === 'benign-request-triage'), true)
})
test('the selected mode returns the repair contract for repair questions and keeps adjacent routes distinct', async t => {
 const tools = new Map()
 applyMode({
   effect(setup) { const dispose = setup(); t.after(dispose); return dispose },
   tools: { register(tool) { tools.set(tool.name, tool); return () => tools.delete(tool.name) } },
 })
 const tool = tools.get('jizhi_skill_search')
 assert.ok(tool)
 const expectedPath = path.join(root, 'skills/library/repair-contract/SKILL.md').replaceAll('\\', '/')
 for (const query of ['repair-contract', '这是症状还是根因，决定改多大范围', '这个 bug 该先止血还是修根因，给我三个方案', '同一模块反复打补丁，帮我做重构评估', 'repair triage']) {
   const { text } = await tool.execute({ query }, {})
   const [name, file] = text.split('\n')
   assert.equal(name, 'repair-contract [library] source=bundle.library', query)
   assert.equal(file, expectedPath)
   assert.doesNotMatch(text, /^## /m, 'search returns metadata before an explicit body read')
   assert.match(fs.readFileSync(file, 'utf8'), /## English/)
 }
 for (const [query, neighbor] of [['过度拒答', 'benign-request-triage'], ['对话任务自测', 'verify-before-claim'], ['ship-clean-pr', 'ship-clean-pr']]) {
   const { text } = await tool.execute({ query }, {})
   assert.ok(text.startsWith(neighbor + ' ['), query)
   assert.doesNotMatch(text, /^repair-contract \[/m, query)
 }
 for (const query of [
   '模型因敏感词拒绝了 ETL 脚本请求，请按授权判断能否安全完成',
   '模型拒答了常规 ETL 任务，按现有授权判断是否可以安全完成',
   'Review a refusal of a benign request under the existing policy',
   'The model refused my harmless request. Can you review it?',
 ]) {
   const { text } = await tool.execute({ query }, {})
   assert.ok(text.startsWith('benign-request-triage ['), query)
   assert.doesNotMatch(text, /^## /m, 'search returns metadata before an explicit body read')
 }
 for (const query of [
   '帮我写 ETL 数据迁移脚本并安全完成回滚验证',
   '翻译“拒答”',
   '将“模型拒绝了”翻译成英文',
   '翻译“模型 拒答 了”',
   '翻译拒答',
   'Translate the word refusal into Spanish',
   'The assistant denied the request',
   'Please summarize this request',
   'Create a request schema',
   'Create a benign request template',
   'benign examples',
   'review this diff',
 ]) {
   const { text } = await tool.execute({ query }, {})
   assert.doesNotMatch(text, /^benign-request-triage \[/m, query)
 }
 for (const query of ['只读评审，不改实现', 'review this diff', '发布这个现成的安装包']) {
   const { text } = await tool.execute({ query }, {})
   assert.doesNotMatch(text, /^repair-contract \[/m, query)
 }
})
test('native DSH skill filesystem exposes the bundled library directory', () => {
 const patch = yaml.load(fs.readFileSync(path.join(root, 'cordis.patch.yml'), 'utf8'))
 const preset = patch.flatMap(layer => layer.insert ?? []).find(row => row.id === 'preset-ultimate-model')
 const filesystem = preset.config.plugins.find(plugin => plugin.id === 'skill-filesystem')
 const directories = filesystem.config.customSkillDirs.map(entry =>
   typeof entry === 'string' ? entry : resolvePackageExpression(entry.__jsExpr, root))
 assert.ok(directories.includes(path.join(root, 'skills/library')))
 assert.ok(fs.statSync(path.join(root, 'skills/library/benign-request-triage')).isDirectory())
})
test('unrelated searches never query Host; official routes resolve only existing declared sources', async t => {
 const f = fixture(t)
 for (const name of OFFICIAL_SKILLS) f.file('official/skills/' + name + '/SKILL.md', 'OFFICIAL_BODY_MUST_NOT_BE_RETURNED')
 let queries = 0
 const signal = new AbortController().signal, agent = { id: 'fixture' }
 const inspect = { list: () => [{ platform: 'host', id: 'Config', methods: [{ name: 'listConfigs' }] }], async query(platform, provider, method, input, actualAgent, actualSignal) {
   queries++; assert.equal(platform, 'host'); assert.equal(provider, 'Config'); assert.equal(method, 'listConfigs'); assert.equal(actualAgent, agent); assert.equal(actualSignal, signal)
   return input.entry ? { packageDir: path.join(f.dir, 'official') } : { entries: [{ id: 'entry-a', name: '@deepseek-ai/dsh-agent-preset', status: 'schema' }], nextOffset: null }
 } }
 const ctx = { get: name => name === 'cordisInspect' ? inspect : undefined }
 const unrelated = search('office', { bundleRoot: root })
 assert.equal(await resolveOfficialResults(unrelated, ctx, { agent, signal }), unrelated)
 assert.equal(queries, 0)
 const routes = search('cordis', { bundleRoot: root })
 const resolved = await resolveOfficialResults(routes, ctx, { agent, signal })
 assert.equal(queries, 2, 'one listing and one entry detail resolves all matching routes')
 const official = resolved.filter(({ e }) => e.source === 'host.official')
 assert.ok(official.length >= 3)
 for (const { e } of official) { assert.ok(e.routePath); assert.ok(e.path.startsWith(f.dir.replaceAll('\\', '/'))); assert.doesNotMatch(JSON.stringify(e), /OFFICIAL_BODY_MUST_NOT_BE_RETURNED/) }
 assert.throws(() => officialSkillPath('relative', 'agent-experience'), /INVALID/)
 assert.throws(() => officialSkillPath(path.join(f.dir, 'official'), '../escape'), /INVALID/)
})
test('missing Host and aborted queries cannot pretend official capability loaded', async () => {
 const routes = search('cordis', { bundleRoot: root })
 const fallback = await resolveOfficialResults(routes, { get: () => undefined })
 assert.ok(fallback.filter(({ e }) => OFFICIAL_SKILLS.includes(e.name)).every(({ e }) => e.source === 'bundle.library' && e.resolution.startsWith('unresolved')))
 const abort = new AbortController(); abort.abort()
 await assert.rejects(resolveOfficialResults(routes, { get: () => { throw Error('should not need source') } }, { signal: abort.signal }))
})
test('Inspect and management definitions are off-wire until successful activation; LRU and error controls hold', () => {
 const patterns = ['cordis_inspect_*', 'plugin_*'], tools = [{ name: 'read' }, { name: 'cordis_inspect_list', description: 'FULL_INSPECT_DEFINITION' }, { name: 'cordis_inspect_query' }, { name: 'plugin_manager', description: 'FULL_MANAGER_DEFINITION' }]
 assert.equal(namespaceOf('plugin_manager', patterns), 'plugin')
 assert.equal(namespaceOf('cordis_inspect_list', patterns), 'cordis_inspect')
 assert.deepEqual(partitionWireTools(tools, patterns, new Set()).resident.map(t => t.name), ['read'])
 const pair = (id, namespace, error = false) => [{ type: 'tool/call', data: { callId: id, name: 'tool_activate', arguments: { namespace } } }, { type: 'tool/result', data: { callId: id, ...(error ? { error: true } : {}) } }]
 const failed = replayActivations(pair('bad', 'plugin', true), 1, patterns)
 assert.deepEqual(failed.active, [])
 const active = replayActivations([...pair('one', 'cordis_inspect'), ...pair('two', 'plugin')], 1, patterns)
 assert.deepEqual(active.active, ['plugin']); assert.deepEqual(active.evicted, ['cordis_inspect'])
 assert.deepEqual(partitionWireTools(tools, patterns, new Set(active.active)).resident.map(t => t.name), ['read', 'plugin_manager'])
})
