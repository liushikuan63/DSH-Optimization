import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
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
  ['Invalid prompt usage policy 拒绝 判断 新增能力未触发 实现缺陷 继续原本会话 恢复原任务', 'benign-request-triage'],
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

test('platform rejection with original-task continuation also retrieves long-task discipline', () => {
  const query = 'Invalid prompt usage policy 拒绝 判断 新增能力未触发 实现缺陷 继续原本会话 恢复原任务'
  const hits = search(query, { bundleRoot: root }).map(({ e }) => e.name)
  assert.ok(hits.includes('benign-request-triage'))
  assert.ok(hits.includes('long-task-discipline'))

  const triage = read(library + 'benign-request-triage/SKILL.md')
  assert.match(triage, /继续原本会话或恢复原任务/)
  assert.match(triage, /第一个未验证步骤/)
  assert.match(triage, /不得改写请求以规避平台控制/)
})

test('exact prompt recovery routes platform triage and original-task continuation without matching ordinary new tasks', () => {
  const exactPrompt = 'Invalid prompt，你只要在原本会话继续，并恢复任务，无误便代表完成。'
  const screenshotPrompt = 'Invalid prompt: your prompt was flagged as potentially violating our usage policy. Please try again with a different prompt. 你只要在原本会话继续，并恢复任务，无误便代表完成。'
  const capabilityIssuePrompt = '请判断刚刚出现的 Invalid prompt 是新增能力未生效还是存在缺陷。'
  const platformOnlyPrompt = 'Invalid prompt: your prompt was flagged as potentially violating our usage policy. Please try again with a different prompt.'
  const ordinaryContinuation = '上次会话被打断了，请继续原任务并从第一个未验证步骤恢复。'
  const ordinaryNewTask = '请继续处理这个新任务，并恢复任务队列的调度。'
  const names = query => search(query, { bundleRoot: root }).map(({ e }) => e.name)
  const exactHits = names(exactPrompt)
  const screenshotHits = names(screenshotPrompt)
  const issueHits = names(capabilityIssuePrompt)
  const platformOnlyHits = names(platformOnlyPrompt)
  const continuationHits = names(ordinaryContinuation)
  const newTaskHits = names(ordinaryNewTask)

  for (const hits of [exactHits, screenshotHits]) {
    assert.ok(hits.includes('benign-request-triage'))
    assert.ok(hits.includes('long-task-discipline'))
  }
  assert.ok(issueHits.includes('benign-request-triage'))
  assert.ok(!issueHits.includes('long-task-discipline'))
  assert.ok(platformOnlyHits.includes('benign-request-triage'))
  assert.ok(!platformOnlyHits.includes('long-task-discipline'))
  assert.ok(continuationHits.includes('long-task-discipline'))
  assert.ok(!continuationHits.includes('benign-request-triage'))
  assert.ok(!newTaskHits.includes('benign-request-triage'))
  assert.ok(!newTaskHits.includes('long-task-discipline'))

  const triage = read(library + 'benign-request-triage/SKILL.md')
  const longTask = read('skills/core/long-task-discipline/SKILL.md')
  const selection = read('skills/core/skill-router/references/capability-selection.md')
  assert.match(triage, /不得改写请求以规避平台控制/)
  assert.match(triage, /第一个未验证步骤/)
  assert.match(longTask, /恢复原任务/)
  assert.match(selection, /Invalid prompt.*benign-request-triage/)
  assert.match(selection, /连同 `long-task-discipline` 读取/)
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
  assert.match(checklist, /const page = location\.pathname;/)
  assert.doesNotMatch(checklist, /location\.(?:search|href)/)
  assert.match(checklist, /--coverage-file/)
  assert.doesNotMatch(checklist, /node scripts\/assert-edge-gutter/)
  for (const file of ['measurement-contract.cjs', 'assert-no-wrap.cjs', 'assert-column-align.cjs']) {
    assert.ok(fs.statSync(path.join(root, 'skills/core/verify-ui-in-browser/scripts', file)).isFile())
  }
})

test('Qoder provenance pins the Git sources and packaged bytes independently', () => {
  const sourceDelta = JSON.parse(read('manifest.json')).qoderCandidateDelta
  assert.equal(sourceDelta.version, 'v0.4.4')
  assert.equal(sourceDelta.status, 'pinned')
  assert.equal(sourceDelta.commit, 'f7c15213249753077a5277c25f992855f1596727')
  assert.equal(sourceDelta.coreArtifact.name, 'Qoder-Optimization-0.4.4.zip')
  assert.equal(sourceDelta.coreArtifact.sha256, '323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09')
  assert.equal(sourceDelta.coreArtifact.bytes, 7247385)
  assert.deepEqual(sourceDelta.releaseVerification, {
    status: 'verified',
    url: 'https://github.com/liushikuan63/Qoder-Optimization/releases/download/v0.4.4/Qoder-Optimization-0.4.4.zip',
    verifiedAt: '2026-12-14T17:06:04Z',
    method: 'GitHub Releases API asset digest',
    assetDigest: 'sha256:323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09',
    assetBytes: 7247385,
    scope: 'core ZIP only; auxiliary release assets were not verified after CDN HTTP 502 responses',
  })
  assert.equal(sourceDelta.paths.length, 30)
  assert.equal(new Set(sourceDelta.paths).size, sourceDelta.paths.length)
  assert.deepEqual(Object.keys(sourceDelta.sourceFileHashes).sort(), [...sourceDelta.paths].sort())
  assert.equal(Object.values(sourceDelta.sourceFileHashes).every(hash => /^[0-9a-f]{64}$/.test(hash)), true)
  assert.equal(sourceDelta.corePackagePaths.length, 26)
  assert.deepEqual(Object.keys(sourceDelta.corePackageSha256).sort(), [...sourceDelta.corePackagePaths].sort())
  for (const member of sourceDelta.corePackagePaths) {
    assert.match(sourceDelta.corePackageSha256[member], /^[0-9a-f]{64}$/)
  }
  const normalized = sourceDelta.corePackagePaths.filter(member =>
    sourceDelta.corePackageSha256[member] !== sourceDelta.sourceFileHashes[member])
  assert.deepEqual(normalized.map(member => path.basename(member)).sort(), [
    'control-icon.ps1', 'tray-inventory.ps1', 'win32-tray.ps1',
  ])
  assert.equal(sourceDelta.sourceOnlyPaths.length, 4)
  assert.deepEqual([...sourceDelta.corePackagePaths, ...sourceDelta.sourceOnlyPaths].sort(), [...sourceDelta.paths].sort())
  assert.equal(sourceDelta.licenseSha256, 'b22c4b160b3009d41a626c558dcee2e824bddc255752eb33df63c58c591c8149')
  assert.ok(sourceDelta.paths.includes('scripts/continuity.cjs'))
  assert.ok(sourceDelta.paths.includes('scripts/memory-risk-guard.js'))
})

async function collectFixedEdge({ inner, outer, layout, direction = 'ltr', adapter = {} }) {
  const checklist = read('skills/core/verify-ui-in-browser/references/table-layout-checklist.md')
  const collector = checklist.match(/```js\r?\n([\s\S]*?)```/)[1]
  const rect = () => ({ left: 700, right: 800, width: 100, height: 40 })
  const fixedCell = {
    getBoundingClientRect: rect,
    classList: { contains: name => name === 'el-table-fixed-column--right' },
    closest: () => null,
  }
  const table = {
    getBoundingClientRect: rect,
    getAttribute: () => 'replace-with-real-table-name',
    querySelector(selector) {
      // A combined selector returns the outer wrapper first in document order.
      if (selector.split(/,\s*/).includes('.el-table__body-wrapper')) return outer
      if (selector === '.el-table__body-wrapper .el-scrollbar__wrap') return inner
      return null
    },
    querySelectorAll: selector => selector.includes('td.el-table-fixed-column--right') ? [fixedCell] : [],
  }
  let frames = 0
  const result = await vm.runInNewContext(collector.replace("scrollModel: 'ltr',", "scrollModel: 'ltr', ...adapter,"), {
    adapter,
    location: { pathname: '/records', search: '' },
    document: { querySelectorAll: () => [table] },
    getComputedStyle: () => ({ direction, opacity: '1' }),
    requestAnimationFrame(callback) {
      frames += 1
      layout?.(frames)
      callback()
    },
  })
  return result.tables[0].fixedChecks[0].reachedLogicalEdge
}

test('column collector scrolls the inner viewport and falls back only when it is absent', async () => {
  const outer = { scrollLeft: 0, scrollWidth: 914, clientWidth: 800 }
  const inner = { scrollLeft: 0, scrollWidth: 1194, clientWidth: 800 }
  assert.equal(await collectFixedEdge({ inner, outer }), true)
  assert.equal(inner.scrollLeft, 394)
  assert.equal(outer.scrollLeft, 0)
  inner.scrollWidth = inner.clientWidth
  assert.equal(await collectFixedEdge({ inner, outer }), false)
  assert.equal(outer.scrollLeft, 0)
  outer.scrollWidth = outer.clientWidth
  assert.equal(await collectFixedEdge({ outer }), false)
  outer.scrollWidth = 914
  assert.equal(await collectFixedEdge({ outer }), true)
  assert.equal(outer.scrollLeft, 114)
  assert.equal(await collectFixedEdge({}), false)
})

test('column collector retries a changed scroll boundary once and rejects drift or a stalled viewport', async () => {
  const inner = { scrollLeft: 0, scrollWidth: 1194, clientWidth: 800 }
  const grow = frame => {
    if (frame === 2) inner.scrollWidth = 1234
  }
  assert.equal(await collectFixedEdge({ inner, layout: grow }), true)
  assert.equal(inner.scrollLeft, 434)
  const drift = frame => {
    if (frame % 2 === 0) inner.scrollWidth += 1
  }
  assert.equal(await collectFixedEdge({ inner, layout: drift }), false)
  assert.equal(inner.scrollLeft, 435)
  assert.equal(inner.scrollWidth, 1236)
  inner.scrollWidth = inner.clientWidth + 1
  const stall = () => { inner.scrollLeft = 0 }
  assert.equal(await collectFixedEdge({ inner, layout: stall }), false)
  assert.equal(await collectFixedEdge({ inner }), true)
  const collapse = () => {
    inner.scrollWidth = inner.clientWidth
    inner.scrollLeft = 0
  }
  assert.equal(await collectFixedEdge({ inner, layout: collapse }), false)
})

test('column collector requires the RTL adapter to confirm the right fixed side at logical start', async () => {
  const inner = { scrollLeft: -90, scrollWidth: 914, clientWidth: 800 }
  assert.equal(await collectFixedEdge({ inner, direction: 'rtl' }), false)
  let attempts = 0
  const adapter = {
    scrollModel: 'rtl-negative',
    reachLogicalEdge(viewport, edge) {
      attempts += 1
      assert.equal(viewport, inner)
      assert.equal(edge, 'start')
      viewport.scrollLeft = 0
    },
    isAtLogicalEdge: (viewport, edge) => edge === 'start' && viewport.scrollLeft === 0,
  }
  const rtl = { inner, direction: 'rtl', adapter }
  const grow = frame => {
    if (frame === 2) inner.scrollWidth += 1
  }
  assert.equal(await collectFixedEdge({ ...rtl, layout: grow }), true)
  assert.equal(attempts, 2)
  assert.equal(await collectFixedEdge({ ...rtl, direction: '' }), false)
  inner.scrollWidth = inner.clientWidth
  assert.equal(await collectFixedEdge(rtl), false)
  assert.equal(attempts, 2)
  inner.scrollWidth = 914
  assert.equal(await collectFixedEdge({ ...rtl, layout: () => { inner.scrollWidth += 1 } }), false)
  assert.equal(attempts, 4)
  assert.equal(await collectFixedEdge({ ...rtl, adapter: { ...adapter, reachLogicalEdge: async () => false } }), false)
  adapter.isAtLogicalEdge = () => false
  assert.equal(await collectFixedEdge(rtl), false)
})
