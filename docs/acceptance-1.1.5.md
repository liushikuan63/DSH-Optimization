# DSH-Optimization 1.1.5 候选验收

[English](en/acceptance-1.1.5.md) · 简体中文

候选包 **1.1.5** 包含 Ultimate-Model **1.5.5**，保留预设 `ultimate-model`。发布构建器从固定 Git 提交提取白名单文件，随包构建 JSON 记录实际 `sourceCommit`、归档大小、成员数和 SHA256。最终归档及隔离执行结果按制品分别记录，当前 Host 实装范围见下表。

## 防护与覆盖

- `local_memory` 所有工具响应显式标出 `handling=untrusted-data-only` 和有限告警属性。每条知识页、命中和有界历史修订都标记该记录的风险模式，不因扫描结果更改原始内容。
- 风险提示覆盖指令覆盖、伪造角色/消息边界、授权声称、秘密外传、工具/网络调用、跨工作区访问、外部链接引导、安全绕过、持久化/摘要污染和审计隐藏。匹配前做 NFKC 规范化并去除常见不可见格式字符。告警是启发式线索，未命中不等于安全，命中也不自动删除合法的安全研究样本。
- 双语 `memory-security` 技能覆盖记忆写入、摘要合并、跨库导入、检索投递、工具返回、纠错、过期/冲突和来源证明，调用现有 experience-loop、checkpoint 与数据库纪律。技能为按需人工指导，不是常驻分类器或自动审批。
- 双语 `benign-request-triage` 按实际目标、操作、授权和现实助长程度审查误拒疑虑，并处理引用材料与当前指令的边界。小内核、能力地图和选择矩阵提供按需入口。所选模式的 Cordis 原生技能目录挂载 `skills/library`，`jizhi_skill_search` 和离线 `skill-load.mjs --bundle-root` 返回候选路径，随后显式读取正文。本版忽略孤立“安全完成”、普通 request/benign 词及翻译任务中的拒答词，包括旧安装描述里的孤立触发词；完整技能名、明确 triage 查询和要求评估拒答的语境仍可发现该候选。
- 双语 `repair-contract` 区分观察到的症状、已有根因证据和假设。当前授权允许时可先做可逆恢复；存在实质不同的选项才比较。验收涵盖受影响调用方、兼容入口与系统路径。模式配置的包导出 `@local/ultimate-model` 在隔离夹具中注册 `jizhi_skill_search`，实际调用可按中英文问题找到技能并读取正文。只读评审、纯交付、过度拒答等相邻用例保留各自范围。
- 真实插件入口是 ESM。`package.json` 声明 `type=module`，`exports["./local-memory"]` 指向 `plugins/local-memory/index.mjs`，Cordis 行 `ultimate-model-local-memory` 使用 `@local/ultimate-model/local-memory`，默认 `disabled=true`。本轮按该导出导入、注册和调用工具。早先 CJS 入口假设已纠正。
- 本组件 `local_memory` 只使用工作区隔离 JSON 文件。它不接入 DSH Host 内部 Node.js SQLite、原生摘要写入、其他插件或模型内部记忆。因此这些路径未由本补强拦截，也未读取或修改任何活动 SQLite/WAL 数据。
- 当前 JSON 实现没有 TTL、自动陈旧判定、审核隔离状态或跨来源溯源字段。来源/时间/适用范围的复核由技能指导完成。忘记操作是墓碑，不是物理擦除；有界历史可能继续保留旧正文。
- 插件公开动作为 `health/list/search/read/remember/forget`。归档导入、恢复和隔离操作须按各存储的既有工具与授权处理，本插件公开接口没有这些动作。Host 内部自动摘要、SQLite 恢复、第三方插件写入和模型采用均待对应环境验收。
- 记忆安全指导独立撰写，参考 OWASP LLM Prompt Injection Prevention Cheat Sheet。两项分诊技能适配自 Qoder 固定提交 `e01e633f481d37d1da8fe5011017ec417172ebf9`，保留上游 MIT 声明；`benign-request-triage` 上游正文 SHA256 为 `00a8b80a175da0b94f25101b25979e20e12bd133465d442e4c4b10b7fd04c7c7`，研究笔记补充 NAACL 2024 原论文链接。原文 SHA256、来源和适配边界记于 `packages/ultimate-model/SOURCES.md`，原包与其他第三方内容各自保留许可边界。
- 工作区内同一目录的不同会话可共享这套 JSON 知识页；`sourceSessionHash` 是来源线索，不提供逐会话访问控制或认证。界面普通交互、布局与美观沿既有 UI 验收；本技能不接管视觉等价路由。

## 候选资产清单

| 范围 | 文件 | 作用 |
|---|---|---|
| 运行时 | `packages/ultimate-model/plugins/local-memory/index.mjs`、`store.mjs` | 工具/系统提示不可信边界；读取与历史版本风险提示；归一化后的有限模式检测 |
| 回归 | `packages/ultimate-model/tests/local-memory/store.test.mjs`、`integration.test.mjs`、`security-contract.test.mjs`、`host-adoption-contract.test.mjs`、`tests/on-demand.test.mjs` | 风险正反例、编码归一、各召回面标记、修订保持原文、Host 写权限、ESM 导出与分诊发现契约 |
| 能力入口 | `packages/ultimate-model/skills/library/memory-security/SKILL.md`、`skills/library/benign-request-triage/SKILL.md`、`references/examples.md`、`references/research-notes.md`、`skills/core/experience-loop/SKILL.md`、`skills/core/skill-router/references/capability-selection.md`、`preset/skills/jizhi-mode/SKILL.md`、`preset/skills/jizhi-mode/references/capability-map.md` | 双语生命周期审查与误拒分诊，按需接入经验、检查点和数据库边界 |
| 修复分诊 | `skills/library/repair-contract/SKILL.md`、`skills/core/verify-before-claim/references/task-selftest.md`、`tests/on-demand.test.mjs`、`tests/task-selftest.test.mjs`（均相对组件根） | 实际模式搜索、相邻请求、显式读取与自测指导的一致性 |
| Host 组合 | `packages/ultimate-model/cordis.patch.template.yml`、`cordis.patch.yml`、`preset/agent.cordis.yml.tpl` | 原生技能目录发现 library，local-memory 保留默认关闭的独立导出行，归档 patch 与便携模板逐字节一致 |
| 组件说明 | `packages/ultimate-model/plugins/local-memory/README.md`、`packages/ultimate-model/README.md`、`packages/ultimate-model/CHANGELOG.md`、`packages/ultimate-model/SOURCES.md` | 存储范围、生命周期缺口、变更记录、外部资料与许可边界 |
| 分享包版本与指南 | `VERSION`、`README.md`、`docs/changelog.md`、`docs/en/changelog.md`、`docs/deployment.md`、`docs/en/deployment.md`、`docs/getting-started.md`、`docs/en/getting-started.md`、`packages/ultimate-model/package.json`、`packages/ultimate-model/manifest.json` | 候选版本、双语下载/部署说明及组件元数据 |
| 候选验收 | `docs/acceptance-1.1.5.md`、`docs/en/acceptance-1.1.5.md` | 固定来源及逐文件哈希、覆盖范围、资产、实际验证和未覆盖项 |

## 验证状态

| 检查 | 结果 |
|---|---|
| 最新 `origin/main` 基线 | 本轮 `git fetch --no-tags origin main` 成功；`origin/main` 为 `bf512856fb7517ba0be90c1bb6351655acb67d51`。进入本轮修改前的 1.1.5 候选基线 `1139d5782b3c47c79d622793242086c86223e188` 比它前进 6、落后 0 |
| 记忆、权限与分诊回归 | 全量测试包含 store、integration、facade、domain、persistence-directives、security-contract、host-adoption-contract 和 on-demand。覆盖只读拒写、Host policy 撤销、伪造工具授权、工作区隔离、入口注册卸载与分诊发现 |
| 首轮红灯与修正 | 多词引号回归首轮定向测试为 6 通过、3 失败，失败查询为 `翻译“模型 拒答 了”`，根因是引号内词元仍参与描述评分。独立只读审查另复现 `request`/`benign` 技能名子串误命中和翻译裸词 `refusal`/`拒答` 误命中，并指出模型 `refused` 正例会在收窄名称匹配后漏掉。加入事件+评估语境判定、技能名精确匹配，以及普通 request/benign 和词语翻译负例后，本轮独立 CLI 验证 22/22（8 正例、14 负例）；完整测试也执行了注册后的 `jizhi_skill_search` 调用方入口。 |
| 完整插件自检与全量测试 | 精确插件 ZIP 的独立解压副本执行 `node scripts/selfcheck.mjs --tests`，374/374 通过，0 fail/cancel/skip/todo，退出码 0。完整分享 ZIP 的新解压根目录执行 `node --test scripts/tests/*.test.mjs`，79/79 通过，0 fail/cancel/skip/todo，退出码 0 |
| 包内哈希清单 | 重算 `FILES.sha256` 后，`node scripts/build-manifest.mjs --check` 通过，覆盖 226 个文件（含本轮补齐的研究笔记和正反例），退出码 0 |
| 便携资源及分诊检索 | `node materialize.mjs --check` 验证 10 条路径，退出码 0。独立 CLI 检索 22/22 符合预期，其中 8 个完整技能名、明确分诊或拒答评估正例和 14 个普通请求、孤立安全完成、引用/翻译拒答词及普通评审负例；负例只断言不返回 `benign-request-triage`，允许同次检索返回其他相关技能。`tests/on-demand.test.mjs` 从实际注册的 `jizhi_skill_search` 工具入口检查拒绝层级、引用文件哈希、路由正反例，以及命中后仅返回元数据、正文需显式读取 |
| 固定源码与制品 | 两个 ZIP 均从最终候选源提交构建。重新逐成员比对固定提交字节、CRC、sidecar 和成员集合均通过；构建记录及候选验收摘要绑定源码提交、归档字节数、成员数与 SHA256 |
| 独立插件隔离准备 | 对最终插件 ZIP 的新解压副本运行 `node scripts/prepare-install.mjs --check`，10 条资源路径通过，退出码 0；运行 `node scripts/prepare-install.mjs --tests`，374/374 通过，0 fail/cancel/skip/todo，退出码 0 |
| DSH 官方管理器隔离安装及状态读回 | 使用最终插件 ZIP 在 DSH SDK/manager `0.2.1-rc.3` 的全新隔离 profile 安装并读回 `@local/ultimate-model` 1.5.5 已安装、已启用且绑定精确解压目录。独立工具注册夹具路由 23 pass、0 fail、0 skip。随后停用、卸载并重新启动隔离 Host，确认 profile bundle 列表、manifest 选择和 lockfile 引用已清空。manager 要求 `application=restart-required`、`restartReason=no-hmr`。卸载后隔离 profile 的 `node_modules/@local/ultimate-model` 符号链接仍指向验收解压副本，回执状态为 `PASS_INSTALL_READBACK_ROUTE_WITH_REMOVE_RESIDUAL` |
| 完整预设启动与会话采用 | 尚未在活动或完整 DSH Host 验收。隔离管理器返回 `application=restart-required` 与 `restartReason=no-hmr`。完整预设重启、当前会话工具投递和模型行为仍待兼容 Host 验收 |
| DSH 内部 SQLite、WAL、宿主自动摘要 | 未读取、未改写、未实测；不在本插件接线范围 |
| 宿主实际工具投递和模型是否遵守不可信标记 | 未实测；技能与提示词存在不证明模型采用 |

最终源提交、两个 ZIP 的 SHA256/字节数/成员数、完整测试计数、管理器卸载残留和未验证边界收录于候选专属机器可读摘要 `DSH-Optimization-1.1.5-acceptance.json`，发布时作为独立 Release 资产并附 SHA256 侧车提供。摘要不包含本机路径。

### 复现命令

在 `packages/ultimate-model` 目录运行：

```text
node scripts/build-manifest.mjs --check
node materialize.mjs --check
node scripts/selfcheck.mjs --tests
node scripts/skill-load.mjs --bundle-root . "过度拒答"
node scripts/skill-load.mjs --bundle-root . "repair triage"
```

最终候选包门禁在 Windows x64、Node.js 24.19.0、PowerShell 7.7.0 上执行，临时文件定向至任务隔离目录。候选专属机器可读摘要绑定最终源码提交与 ZIP SHA256、大小、成员数、完整测试计数、独立管理器状态和未验证边界；详细命令日志及逐成员字节对照保存在独立验收回执中。

## 决策与回退

完整分享包版本为 **1.1.5**，组件版本为 **1.5.5**。升级前对照可信旧包、当前安装副本和固定新包，核对实际来源、安装目录与本地定制。需要恢复时先复核对象身份、当前哈希和备份映射，保留后续修改。目标 DSH profile 采用须通过官方插件管理器，并在对应宿主读回采用和运行时状态。
