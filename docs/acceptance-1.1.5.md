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
- 记忆安全指导独立撰写，参考 OWASP LLM Prompt Injection Prevention Cheat Sheet。两项分诊技能适配自 Qoder 固定提交 `a70012e9f35a5144ca4fd53640b456288e4d0ad9`，保留上游 MIT 声明；`benign-request-triage` 上游正文 SHA256 为 `d3fbba1737d077ad959ddfcb1cd20db88b7b887d665e24e1a7b201b06e3daafc`，研究笔记补充 NAACL 2024 原论文链接。原文 SHA256、来源和适配边界记于 `packages/ultimate-model/SOURCES.md`，原包与其他第三方内容各自保留许可边界。
- 工作区内同一目录的不同会话可共享这套 JSON 知识页；`sourceSessionHash` 是来源线索，不提供逐会话访问控制或认证。界面普通交互、布局与美观沿既有 UI 验收；本技能不接管视觉等价路由。

## 候选资产清单

| 范围 | 文件 | 作用 |
|---|---|---|
| 运行时 | `packages/ultimate-model/plugins/local-memory/index.mjs`、`store.mjs` | 工具/系统提示不可信边界；读取与历史版本风险提示；归一化后的有限模式检测 |
| 回归 | `packages/ultimate-model/tests/local-memory/store.test.mjs`、`integration.test.mjs`、`security-contract.test.mjs`、`host-adoption-contract.test.mjs`、`tests/on-demand.test.mjs` | 风险正反例、编码归一、各召回面标记、修订保持原文、Host 写权限、ESM 导出与分诊发现契约 |
| 能力入口 | `packages/ultimate-model/skills/library/memory-security/SKILL.md`、`skills/library/benign-request-triage/SKILL.md`、`skills/core/experience-loop/SKILL.md`、`skills/core/skill-router/references/capability-selection.md`、`preset/skills/jizhi-mode/SKILL.md`、`preset/skills/jizhi-mode/references/capability-map.md` | 双语生命周期审查与误拒分诊，按需接入经验、检查点和数据库边界 |
| 修复分诊 | `skills/library/repair-contract/SKILL.md`、`skills/core/verify-before-claim/references/task-selftest.md`、`tests/on-demand.test.mjs`、`tests/task-selftest.test.mjs`（均相对组件根） | 实际模式搜索、相邻请求、显式读取与自测指导的一致性 |
| Host 组合 | `packages/ultimate-model/cordis.patch.template.yml`、`cordis.patch.yml`、`preset/agent.cordis.yml.tpl` | 原生技能目录发现 library，local-memory 保留默认关闭的独立导出行，归档 patch 与便携模板逐字节一致 |
| 组件说明 | `packages/ultimate-model/plugins/local-memory/README.md`、`packages/ultimate-model/README.md`、`packages/ultimate-model/CHANGELOG.md`、`packages/ultimate-model/SOURCES.md` | 存储范围、生命周期缺口、变更记录、外部资料与许可边界 |
| 分享包版本与指南 | `VERSION`、`README.md`、`docs/changelog.md`、`docs/en/changelog.md`、`docs/deployment.md`、`docs/en/deployment.md`、`docs/getting-started.md`、`docs/en/getting-started.md`、`packages/ultimate-model/package.json`、`packages/ultimate-model/manifest.json` | 候选版本、双语下载/部署说明及组件元数据 |
| 候选验收 | `docs/acceptance-1.1.5.md`、`docs/en/acceptance-1.1.5.md` | 覆盖范围、资产、实际验证和未覆盖项 |

## 验证状态

| 检查 | 结果 |
|---|---|
| 最新 `origin/main` 基线 | `git fetch --no-tags origin main` 成功；本轮基线 `bf512856fb7517ba0be90c1bb6351655acb67d51` 与抓取时远端 `main` 相同。候选另包含 v1.1.4 的两次已发布范围提交 |
| 记忆、权限与分诊回归 | 全量测试包含 store、integration、facade、domain、persistence-directives、security-contract、host-adoption-contract 和 on-demand。覆盖只读拒写、Host policy 撤销、伪造工具授权、工作区隔离、入口注册卸载与分诊发现 |
| 首轮红灯与修正 | 多词引号回归首轮定向测试为 6 通过、3 失败，失败查询为 `翻译“模型 拒答 了”`，根因是引号内词元仍参与描述评分。独立只读审查另复现 `request`/`benign` 技能名子串误命中和翻译裸词 `refusal`/`拒答` 误命中，并指出模型 `refused` 正例会在收窄名称匹配后漏掉。加入事件+评估语境判定、技能名精确匹配，以及普通 request/benign 和词语翻译负例后，定向套件最终 9/9 通过；两轮失败日志和最终日志保存在本机发布证据目录 |
| 完整插件自检与全量测试 | 安装规格修复后，`node scripts/selfcheck.mjs --tests` 通过 373/373，0 failed、0 cancelled、0 skipped、0 todo，退出码 0。完整分享包根目录 `node --test scripts/tests/*.test.mjs` 通过 79/79，0 failed、0 cancelled、0 skipped、0 todo，退出码 0。原始日志在本机 v1.1.5 发布证据目录 |
| 包内哈希清单 | 最终重算 `FILES.sha256` 后 `node scripts/build-manifest.mjs --check` 通过，覆盖 224 个文件，退出码 0 |
| 便携资源及分诊检索 | `node materialize.mjs --check` 验证 10 条路径，退出码 0。离线 CLI 16 项正反检索全部符合预期，其中 6 个明确分诊/拒答评估正例和 10 个普通请求、孤立安全完成、引用/翻译拒答词及普通评审负例；负例只断言不返回 `benign-request-triage`，允许同次检索返回其他相关技能。`tests/on-demand.test.mjs` 还从实际注册的 `jizhi_skill_search` 工具入口覆盖相同路由并检查命中后仅返回元数据、正文需显式读取 |
| 固定源码与制品 | 发布构建器从固定 Git commit 构建完整包和独立插件 ZIP，并把实际 commit、字节数、成员数和 SHA256 写入 `DSH-Optimization-1.1.5-all-build.json`。独立归档/源码字节比较绑定这些 SHA，记录在外部发布验收材料中。构建输出置于仓库外 |
| 独立插件隔离准备 | 使用固定插件 ZIP 的独立解压副本和 prepare 副本运行 `node scripts/prepare-install.mjs --tests`，核对自检、索引物化、ESM 导出和路由。归档哈希与执行副本对应关系记录在外部发布验收材料中 |
| DSH 官方管理器隔离安装及状态读回 | 独立对照使用候选 `e74499b` 的组件 ZIP、SDK 0.2.1-rc.3、pnpm 11.28.5 和隔离 `runProfile`。官方 manager 的 `file:` 安装读回 1.5.5、enabled、profile 内实体目录和两项技能正文。安装后路由 fixture 17/17。裸目录移除后仍可解析 junction；在同一 profile 用同源 `file:` 规格重装、停用、移除后，manifest、lock、列表均无该包，目录消失。fresh `runProfile` 和 shutdown 后独立 Node 进程均返回 `MODULE_NOT_FOUND`，225 个准备源文件字节保持一致。每次新构建的安装验收以对应 ZIP SHA 的外部记录为准 |
| 完整预设启动与会话采用 | 尚未在活动或完整 DSH Host 验收。隔离管理器返回 `application=restart-required` 与 `restartReason=no-hmr`。完整预设重启、当前会话工具投递和模型行为仍待兼容 Host 验收 |
| DSH 内部 SQLite、WAL、宿主自动摘要 | 未读取、未改写、未实测；不在本插件接线范围 |
| 宿主实际工具投递和模型是否遵守不可信标记 | 未实测；技能与提示词存在不证明模型采用 |

### 复现命令

在 `packages/ultimate-model` 目录运行：

```text
node scripts/build-manifest.mjs --check
node materialize.mjs --check
node scripts/selfcheck.mjs --tests
node scripts/skill-load.mjs --bundle-root . "过度拒答"
node scripts/skill-load.mjs --bundle-root . "repair triage"
```

本轮完整源码自检在 Windows x64、Node.js 24.19.0、PowerShell 7.7.0 上执行。`SKILL_INDEX_TEST_TMPDIR`、`TEMP`、`TMP` 和 `TMPDIR` 指向用户 Home 外的任务临时目录。原始测试日志、固定 ZIP 构建信息、逐文件字节对照和隔离准备均按最终 source commit 与 ZIP SHA 记录在本机 v1.1.5 交付证据目录。旧裸目录与 `file:` 的安装、移除及同源替换独立对照见本机交付材料 `manager-removal-diagnosis`。首次复合验证因探针路由夹具路径错误在移除前中止，修正路径后在新 profile 完整复跑通过。

## 决策与回退

完整分享包版本为 **1.1.5**，组件版本为 **1.5.5**。升级前对照可信旧包、当前安装副本和固定新包，核对实际来源、安装目录与本地定制。需要恢复时先复核对象身份、当前哈希和备份映射，保留后续修改。目标 DSH profile 采用须通过官方插件管理器，并在对应宿主读回采用和运行时状态。
