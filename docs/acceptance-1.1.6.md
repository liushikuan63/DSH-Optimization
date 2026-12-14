# DSH-Optimization 1.1.6 候选验收

[English](en/acceptance-1.1.6.md) · 简体中文

本候选包含 Ultimate-Model 1.5.6，保留 ultimate-model ID。最终 DSH 构建回执将把完整包和组件包绑定到同一个固定源码提交。Qoder v0.4.2 提交 e01e633f481d37d1da8fe5011017ec417172ebf9 仅作为历史基线。新增记忆安全与分诊改进固定来自 Qoder v0.4.4 提交 f7c15213249753077a5277c25f992855f1596727；本地核心 ZIP SHA-256 候选为 323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09。公开 core ZIP 资产字节读回已由 GitHub Releases API asset digest 验证；辅助 Release 资产因 CDN HTTP 502 未验证。

## 变更与边界

- `memory-security` 增加 transcript/session/message ID/excerpt 来源绑定、调用方可编辑 `promoted` 与无密钥摘要限制、SQLite 同事务隔离、精确归档成员和跨设备恢复失败处理。DSH 本地 `local_memory` 仍是 workspace 隔离 JSON 文件，本候选没有接入或防护 Host 内部 SQLite、自动摘要或其他未接线的记忆写入者。
- 新增桌面更新、GitHub Actions 配额、WebView2、Electron、HID、WebSocket/MQ、SPA 和静态资源八项按需分诊，并接入模式地图、能力选择和包内元数据发现。父 PID/创建时间用于核对真实 WebView2 宿主；协议没有定义 echo 时不发送任意帧；生产 broker/topic 注入必须有明确授权。
- `verify-ui-in-browser` 增加 schema v3 测量验证器和独立 coverage manifest。缺失覆盖为 `INCONCLUSIVE`，本地脚本测试不证明真实浏览器交互或视觉 parity。
- ASAR helper 与托盘取证脚本随组件包分发。helper 的 self-test 仅验证自身夹具。HID 探针脚本没有随包提供，须由目标环境另行审查。HID 31 为 `ERROR_GEN_FAILURE`，不能单独归因驱动不支持；50 为 `ERROR_NOT_SUPPORTED`。同步 I/O 的取消仍需检查线程退出。
- `docs/acceptance-1.1.5.md`、英文验收、`docs/evidence/acceptance-summary.json` 及 sidecar 在本次审计开始时已有本地改动。现状已保留，不用来证明 1.1.6 的包或实装验收。

## 检查结果

| 检查 | 结果 |
|---|---|
| DSH 定向来源、安全、技能索引和路由回归 | `node --test tests/qoder-triage-sync.test.mjs tests/local-memory/security-contract.test.mjs tests/skill-index.test.mjs tests/on-demand.test.mjs`，本次复跑 38/38 通过，0 失败、0 跳过 |
| 插件完整静态检查与测试 | 设置 `SKILL_INDEX_TEST_TMPDIR` 为 Home 外现存临时目录后运行 `node scripts/selfcheck.mjs --tests`，自检报告 manifest 250 个文件、66 个技能、98 个本地链接；本次复跑 387/387 通过，0 失败、0 取消、0 跳过。Node.js `v24.19.0` |
| UI schema v3 测量契约 | `node --test skills/core/verify-ui-in-browser/scripts/measurement-contract.test.cjs`，10/10 通过 |
| 便携资源检查 | `node materialize.mjs --check` 与 `node scripts/prepare-install.mjs --check` 均通过，各验证 10 条资源路径，均为只读 |
| 组件发布清单 | `node scripts/build-manifest.mjs --check` 通过，覆盖 250 个文件 |
| Qoder v0.4.4 固定来源与公开资产 | 提交 f7c15213249753077a5277c25f992855f1596727、本地候选核心 ZIP 为 7,247,385 字节、SHA-256 `323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09`，并记录 30 个 Git blob、26 个 corePackageSha256、4 个 source-only 测试文件和已核对的 MIT LICENSE 哈希；公开 core ZIP 资产字节读回已由 GitHub Releases API asset digest 验证；辅助资产因 CDN HTTP 502 未验证，固定提交 `f6595f2768463ea88ec09243890bfa661ffe9566` 已在仓库外重建并独立验收。完整包 `DSH-Optimization-1.1.6.zip` 为 1,269,850 字节、324 个成员、SHA-256 `70a867888e50a96b3e58179728277718db8ac38489a401376f769439387bf566`；组件包 `Ultimate-Model-1.5.6.zip` 为 894,346 字节、251 个成员、SHA-256 `d67fceb8b107b9b6403c1c286bc960b3ca09e7894f13d66f364553eb75e8a38c`。两个归档均通过 CRC、sidecar、成员集合及逐文件固定提交字节比对。 |
| 当前工作区根目录发布脚本 | 本次 pin 元数据刷新后重新运行 `node --test scripts/tests/*.test.mjs`，79/79 通过，0 失败、取消、跳过、todo，退出码 0，含全部 37 项 deadline 回归。详细计时证据见下节的历史复验记录 |
| 既有 pre-pin 快照 ZIP 根目录测试 | SHA-256 `9f44cf143fc5a0aabd6a85fc3941015af3d46673bdb3073cfa6a1cd29ae67d57`，323 个成员。默认和串行整包运行均为 78/79 通过、1 失败、0 跳过，失败为 `absolute stop timer cancels a slow pending read and restores on time` 的退出请求时限断言。旧 ZIP 的针对性重跑为 1/1 通过 |
| PowerShell 作用域与备份回归 | 从 `packages/ultimate-model` 运行 `pwsh -NoProfile -File tests/queue-scope.test.ps1`，11/11 断言通过；运行 `pwsh -NoProfile -File tests/backup-file.test.ps1 -IncludeMigrationApplyFixture`，7/7 检查通过，两个进程退出码均为 0 |
| DSH Host 会话、活动 SQLite/WAL、自动摘要及模型实际采用 | 未验证。本轮没有启动 Host、写入活动数据库或安装到日常 profile |

首次未配置临时目录的 `selfcheck.mjs --tests` 退出码为 1，原因是缺少必需的临时目录变量。上方 380 项结果来自补齐隔离目录后的重跑。

## 计时回归与现有候选包证据

旧候选构建回执为 `candidate-build-receipt.json`，记录从 HEAD 加明确工作区差异生成的 pre-pin 快照包。本轮重新读取完整包 ZIP 的 SHA-256，与 sidecar 及原验收回执一致。该包内 `diagnostic-deadline` 尚未包含本轮停止路径修复。原整包失败保存在 `full-package-root-tests.log` 和 `full-package-root-tests-serial-rerun.log`，原回执 `OverallResult` 为 `failed-full-package-root-test`。

确定性反例向停止路径首次过早的 `fsyncSync` 注入 500ms 阻塞。旧实现报告 `journal fsync for AUTOMATIC_STOP_TIMER must not precede normal shutdown dispatch`，证据为 `deadline-root-cause-red-d703d121ed3444f68d3828ef20522f55.log`。当前实现先追加停止计时、待取消读取和退出请求事件，退出派发完成后同步 journal。回归同时检查实际 `normalQuit` 派发时间及原有 `observeMs + 250/350ms` 上界，保持失败与恢复结果检查。崩溃时最新未同步事件可能丢失，持久性边界见诊断 API 文档。

此前于 `2026-12-12` 在 Node.js `v24.19.0`、PowerShell `7.7.0` 下复验未提交工作区，定向测试为 1/1，聚合根目录为 79/79，退出码均为 0。聚合中的计时回归为 1625.6477ms。日志 `deadline-focused-timing.log`、`root-suite.log`、对应 `.result.json` 和 `source-before-tests.json` 保存在隔离验收目录。复验的 `scripts/lib/diagnostic-deadline.mjs` SHA-256 为 `e43109c5b09171a683aa8d70a46805428affcecc20fb0b6dfca08b34e7c913e8`，测试 SHA-256 为 `b73ce6fc41123a3e6c258e3e5db9a3429550f904edfeea46fc348dc7e6cd3bdb`。这组结果覆盖当前源码与夹具，最终固定提交 ZIP 的验收仍待后续构包完成。

## 当前发布状态与 pin 收口步骤

本地分支为 `codex/memory-security-dsh-v1.1.5`，本次复核前 HEAD 为 `45d8aa5`，工作树有 19 个已修改跟踪文件、无暂存或未跟踪文件，因此候选尚未冻结。此前记录的远端分支快照为 `origin/codex/memory-security-dsh-v1.1.5` at `e74499b6b69462a89222e788053a3a2a1bc3ef4d`，GitHub Latest 快照为 v1.1.4 / `8bf36ed63fbaaff37622dc45d101b646f91892b6`，本次没有刷新远端状态。已从 HEAD 和明确允许的工作区差异构建一份外部 pre-pin 快照 ZIP，SHA-256 为 `9f44cf143fc5a0aabd6a85fc3941015af3d46673bdb3073cfa6a1cd29ae67d57`，323 个成员。该 ZIP 的整包根目录测试首轮与串行复跑均为 78/79 通过，计时回归失败；当时一次定向重跑虽通过，但不能关闭整包失败。它早于当前工作区修复，不能代表修复后的候选字节。固定来源 ZIP 已从提交 `f6595f2768463ea88ec09243890bfa661ffe9566` 构建并推送候选分支。`packages/ultimate-model/manifest.json` 中的 Qoder v0.4.4 来源项现已固定到上述提交和核心 ZIP SHA-256；公开 Release 字节读回及最终固定提交的 DSH 包验收仍待完成。

Qoder v0.4.4 最终提交已固定；公开核心 ZIP 字节读回已由 GitHub Releases API asset digest 验证，按顺序完成以下剩余步骤：

1. 从 Qoder 远端读回 v0.4.4 Release 核心 ZIP，核对其字节和 SHA-256 `323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09`，并对照固定提交与包成员验证 manifest 的 30 个 Git blob、26 个 corePackageSha256、4 个 source-only 测试文件及 MIT LICENSE 哈希。匹配后更新 releaseVerification 的公开验真字段；若线上哈希不匹配，先调查差异，不覆盖现有 pin。v0.4.2 继续标作历史基线。
2. 运行来源/安全/路由定向测试、UI 契约、`node scripts/selfcheck.mjs --tests`、materialize 和 prepare 检查、manifest 检查、根目录 `node --test scripts/tests/*.test.mjs` 及两个 PowerShell 回归脚本。把实际退出码、计数和跳过数绑定到最终候选字节。
3. 固定并提交 DSH 候选源码。从该准确提交在仓库外全新目录构建两个 ZIP：`python -X utf8 scripts/build-release.py --output-dir <全新仓库外目录> --source-commit <固定 DSH 提交> --component all`。
4. 独立检查 build JSON 和两个 SHA256 sidecar。将 ZIP 解压至全新目录，检查 CRC 与准确成员集合，逐文件对照固定 Git 提交字节，再从解压后的字节运行根目录和插件门禁。把完整成员清单与验收回执写在源码 checkout 外并绑定提交和 ZIP 哈希。
5. 在独立 DSH profile 用官方 manager 安装准确解压的插件，读回版本与路径，执行技能搜索正例和相邻负例，随后停用、卸载，并在 profile 冷启动后核对清理结果。不要使用日常 profile 或其数据库。
6. 第 5 步验收完成后生成 `DSH-Optimization-1.1.6-acceptance.json`，发布时附加同名 `.sha256` 侧车。沿用已发布 v1.1.4 验收资产的 `schemaVersion: 1` 结构，顶层保留 `status`、`release`、`source`、`artifacts`、`checks`、`unverified`、`activeHostAccessed`、`activeSqliteReadOrWritten`、`independentReleaseReview`、`releasePublication` 和 `independentReview`。记录固定源码提交及 parent、分享包和组件版本、两个归档的文件名/字节数/成员数/SHA256/CRC/逐文件来源匹配状态、实际门禁计数与退出码、独立 profile 安装和卸载读回、未验证范围、独立复核结果，以及是否访问活动 Host 或 SQLite。摘要不写机器本地路径，详细日志和成员清单保存在源码 checkout 外的独立验收回执中。摘要侧车使用两个空格分隔摘要和精确文件名，与 ZIP sidecar 格式一致。不要复用 `docs/evidence/acceptance-summary.json`，它属于历史状态摘要。
7. 获得协同发布授权后，推送固定源码并创建版本 tag/Release，附两个 ZIP、sidecar、build JSON、验收摘要和摘要 sidecar。再次下载线上资产并比对本地验收 ZIP 的 SHA256 与字节。

插件文件完整清单以 `packages/ultimate-model/FILES.sha256` 为准，当前共 250 个文件。Qoder 衍生来源清单是 `packages/ultimate-model/manifest.json` 对应来源项中的 30 条 `paths`。完整包构建器从固定提交纳入 `README.md`、`VIBECODING.md`、`VERSION`、`THIRD-PARTY-NOTICES.md`、`.gitignore`、`.gitattributes`、`docs`、`scripts`、`packages` 和 `overlays` 下的已提交内容。当前 1.1.6 尚未提交，因此完整包准确成员清单须在第 4 步由最终固定提交构建的 ZIP 提取并保存。

上列静态和夹具检查证明的是包内代码、引用、路由和测试契约。它们不证明未知 DSH Host 已发现这些技能，也不证明 Host 自动摘要或模型遵守其说明。最终发布包的文件字节、SHA-256 和隔离解压回读以外部制品验收记录为准。
