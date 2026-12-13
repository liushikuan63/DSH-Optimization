import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { search } from '../scripts/skill-load.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8')
const library = 'skills/library/'
const triageSkills = [
  'benign-request-triage',
  'desktop-update-push-triage',
  'diagnose-github-actions-quota',
  'diagnose-windows-webview2-blank-window',
  'electron-app-stuck-spinner-triage',
  'hid-device-protocol-probe',
  'realtime-channel-delivery-triage',
  'spa-loading-hang-triage',
  'static-asset-breakage-triage',
]
const naturalQueries = [
  ['桌面客户端更新失败 更新不生效 electron-updater', 'desktop-update-push-triage'],
  ['GitHub Actions 最近失败很多，怎么查 runner 队列和配额', 'diagnose-github-actions-quota'],
  ['WinUI 应用的 WebView2 登录窗口一直空白，如何确认父进程', 'diagnose-windows-webview2-blank-window'],
  ['Electron 客户端一直转圈，设备同步可能没有回包', 'electron-app-stuck-spinner-triage'],
  ['手柄 USB HID 报告长度和只读收发怎么诊断', 'hid-device-protocol-probe'],
  ['WebSocket 已经 101 但收不到业务消息，还要核对 MQ 触发链', 'realtime-channel-delivery-triage'],
  ['SPA 路由分块加载后页面一直 loading，怀疑缓存 404', 'spa-loading-hang-triage'],
  ['图片 URL 返回 200 但内容是 HTML，检查静态资源回退', 'static-asset-breakage-triage'],
]

test('specialist triage skills are metadata-discoverable through the existing bundle roots', () => {
  const map = read('preset/skills/jizhi-mode/references/capability-map.md')
  const mode = read('preset/skills/jizhi-mode/SKILL.md')
  const selection = read('skills/core/skill-router/references/capability-selection.md')
  for (const name of triageSkills) {
    const hit = search(name, { bundleRoot: root }).find(({ e }) => e.name === name)
    assert.ok(hit, name)
    assert.equal(hit.e.tier, 'library', name)
    assert.ok(map.includes(name), name)
  }
  for (const [query, name] of naturalQueries) {
    const hit = search(query, { bundleRoot: root }).find(({ e }) => e.name === name)
    assert.ok(hit, `${name}: ${query}`)
  }
  assert.match(mode, /Windows 更新、WebView2、Electron、HID/)
  assert.match(selection, /Windows\/桌面与实时链路分诊/)
})

test('platform prompt rejections remain distinct from local skill invocation evidence', () => {
  const skill = read(library + 'benign-request-triage/SKILL.md')
  assert.match(skill, /Invalid prompt.*usage policy/)
  assert.match(skill, /新增能力未触发.*实现缺陷/)
  assert.match(skill, /不证明 DSH Host 已注册|does not prove DSH Host/)
  assert.match(skill, /没有注册拒答事件回调、自动分类器或常驻分诊钩子/)
  assert.match(skill, /不规避拦截|不能绕过/)
})

test('WebView2 ownership follows arbitrary host parent PIDs with product examples scoped', () => {
  const skill = read(library + 'diagnose-windows-webview2-blank-window/SKILL.md')
  assert.match(skill, /ParentProcessId/)
  assert.match(skill, /ParentCreationDate/)
  assert.match(skill, /目标宿主|目标应用/)
  assert.match(skill, /仅.*Outlook|只适用于.*Outlook/)
  assert.doesNotMatch(skill, /Name -match '\^\(msedgewebview2\|olk\)/)
})

test('realtime checks bind protocol probes and MQ injection to actual authorization', () => {
  for (const file of ['SKILL.md', 'references/websocket-mq-verification.md']) {
    const text = read(library + 'realtime-channel-delivery-triage/' + file)
    assert.match(text, /协议明确定义/)
    assert.match(text, /隔离测试 broker/)
    assert.match(text, /生产 broker\/topic.*明确授权/)
  }
})

test('ASAR and HID helper examples expose prerequisites and preserve Windows error semantics', () => {
  const electron = read(library + 'electron-app-stuck-spinner-triage/SKILL.md')
  const hid = read(library + 'hid-device-protocol-probe/SKILL.md')
  const asarPath = path.join(root, library, 'electron-app-stuck-spinner-triage/references/electron-asar-code-forensics/scripts/asar-peek.cjs')
  assert.ok(fs.statSync(asarPath).isFile())
  const selfTest = spawnSync(process.execPath, [asarPath, '--selftest'], { encoding: 'utf8', windowsHide: true })
  assert.equal(selfTest.status, 0, selfTest.stderr)
  assert.match(electron, /asar-peek\.cjs/)
  assert.match(electron, /node "\$P"/)
  assert.match(hid, /does not contain.*hid-enum/)
  assert.match(hid, /err=31.*ERROR_GEN_FAILURE/)
  assert.match(hid, /ERROR_NOT_SUPPORTED.*50|50.*ERROR_NOT_SUPPORTED/)
  assert.match(hid, /995.*ERROR_OPERATION_ABORTED/)
  assert.match(hid, /997.*ERROR_IO_PENDING/)
  assert.match(hid, /1223.*ERROR_CANCELLED/)
  assert.match(hid, /CancelSynchronousIo/)
  assert.match(hid, /does not contain.*hid-enum/)
  assert.equal(fs.existsSync(path.join(root, library, 'hid-device-protocol-probe/scripts/hid-rw-probe.ps1')), false)
  assert.doesNotMatch(hid, /err=31\s*\(`ERROR_NOT_SUPPORTED`\)/)
})

test('memory guidance binds recalled content to verified transcript records', () => {
  const text = read(library + 'memory-security/SKILL.md')
  assert.match(text, /transcript/)
  assert.match(text, /message ID/i)
  assert.match(text, /excerpt/)
  assert.match(text, /unkeyed|无密钥/)
  assert.match(text, /promoted/)
  assert.match(text, /same SQLite write transaction/)
  assert.match(text, /logical exclusion/)
  assert.match(text, /exact expected batch root/)
  assert.match(text, /source removal/)
  assert.match(text, /removal fails/)
})

test('UI table checks ship the schema-v3 contract and an independent coverage manifest', () => {
  const text = read('skills/core/verify-ui-in-browser/SKILL.md')
  assert.match(text, /schema v3/i)
  assert.match(text, /--coverage-file/)
  assert.match(text, /INCONCLUSIVE/)
  assert.match(text, /cannot.*prove.*visual parity|不能单独证明视觉 parity/i)
  const checklist = read('skills/core/verify-ui-in-browser/references/table-layout-checklist.md')
  assert.match(checklist, /location\.pathname \+ location\.search/)
  assert.match(checklist, /--coverage-file/)
  assert.doesNotMatch(checklist, /node scripts\/assert-edge-gutter/)
  for (const file of ['measurement-contract.cjs', 'assert-no-wrap.cjs', 'assert-column-align.cjs']) {
    assert.ok(fs.statSync(path.join(root, 'skills/core/verify-ui-in-browser/scripts', file)).isFile())
  }
  const sourceDelta = JSON.parse(read('manifest.json')).qoderCandidateDelta
  assert.equal(sourceDelta.version, 'v0.4.4')
  assert.equal(sourceDelta.status, 'pinned')
  assert.equal(sourceDelta.commit, '6696f3581b57cb37e747a9123e495a51cd3e4d1e')
  assert.equal(sourceDelta.coreArtifact.sha256, 'da29e9a0215783d856fbdd1110bcfb94b8a83bc07a6c8a56ad25d30dea6fd0a3')
  assert.equal(sourceDelta.releaseVerification.status, 'pending')
  assert.equal(sourceDelta.paths.length, 30)
  assert.equal(new Set(sourceDelta.paths).size, sourceDelta.paths.length)
  assert.deepEqual(Object.keys(sourceDelta.sourceFileHashes).sort(), [...sourceDelta.paths].sort())
  assert.equal(Object.values(sourceDelta.sourceFileHashes).every(hash => /^[0-9a-f]{64}$/.test(hash)), true)
  assert.equal(sourceDelta.corePackagePaths.length, 26)
  assert.equal(sourceDelta.sourceOnlyPaths.length, 4)
  assert.deepEqual([...sourceDelta.corePackagePaths, ...sourceDelta.sourceOnlyPaths].sort(), [...sourceDelta.paths].sort())
  assert.equal(sourceDelta.licenseSha256, 'b22c4b160b3009d41a626c558dcee2e824bddc255752eb33df63c58c591c8149')
  assert.ok(sourceDelta.paths.includes('scripts/continuity.cjs'))
  assert.ok(sourceDelta.paths.includes('scripts/memory-risk-guard.js'))
})
