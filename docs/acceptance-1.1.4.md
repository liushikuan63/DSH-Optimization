# DSH-Optimization 1.1.4 候选验收

[English](en/acceptance-1.1.4.md) · 简体中文

候选包 **1.1.4** 包含 Ultimate-Model **1.5.4**，保留预设 `ultimate-model`。开发基线为 `bf512856fb7517ba0be90c1bb6351655acb67d51`。发布构建器从固定 Git 提交提取白名单文件，随包构建 JSON 记录实际 `sourceCommit`、归档大小、成员数和 SHA256。最终归档及隔离执行结果按制品分别记录，当前 Host 实装范围见下表。

## 防护与覆盖

- `local_memory` 所有工具响应显式标出 `handling=untrusted-data-only` 和有限告警属性。每条知识页、命中和有界历史修订都标记该记录的风险模式，不因扫描结果更改原始内容。
- 风险提示覆盖指令覆盖、伪造角色/消息边界、授权声称、秘密外传、工具/网络调用、跨工作区访问、外部链接引导、安全绕过、持久化/摘要污染和审计隐藏。匹配前做 NFKC 规范化并去除常见不可见格式字符。告警是启发式线索，未命中不等于安全，命中也不自动删除合法的安全研究样本。
- 双语 `memory-security` 技能覆盖记忆写入、摘要合并、跨库导入、检索投递、工具返回、纠错、过期/冲突和来源证明，调用现有 experience-loop、checkpoint 与数据库纪律。技能为按需人工指导，不是常驻分类器或自动审批。
- 双语 `benign-request-triage` 按实际目标、操作、授权和现实助长程度审查误拒疑虑，并处理引用材料与当前指令的边界。小内核、能力地图和选择矩阵提供按需入口。所选模式的 Cordis 原生技能目录挂载 `skills/library`，`jizhi_skill_search` 和离线 `skill-load.mjs --bundle-root` 返回候选路径，随后显式读取正文。
- 双语 `repair-contract` 区分观察到的症状、已有根因证据和假设。当前授权允许时可先做可逆恢复；存在实质不同的选项才比较。验收涵盖受影响调用方、兼容入口与系统路径。模式配置的包导出 `@local/ultimate-model` 在隔离夹具中注册 `jizhi_skill_search`，实际调用可按中英文问题找到技能并读取正文。只读评审、纯交付、过度拒答等相邻用例保留各自范围。
- 真实插件入口是 ESM。`package.json` 声明 `type=module`，`exports["./local-memory"]` 指向 `plugins/local-memory/index.mjs`，Cordis 行 `ultimate-model-local-memory` 使用 `@local/ultimate-model/local-memory`，默认 `disabled=true`。本轮按该导出导入、注册和调用工具。早先 CJS 入口假设已纠正。
- 本组件 `local_memory` 只使用工作区隔离 JSON 文件。它不接入 DSH Host 内部 Node.js SQLite、原生摘要写入、其他插件或模型内部记忆。因此这些路径未由本补强拦截，也未读取或修改任何活动 SQLite/WAL 数据。
- 当前 JSON 实现没有 TTL、自动陈旧判定、审核隔离状态或跨来源溯源字段。来源/时间/适用范围的复核由技能指导完成。忘记操作是墓碑，不是物理擦除；有界历史可能继续保留旧正文。
- 插件公开动作为 `health/list/search/read/remember/forget`。归档导入、恢复和隔离操作须按各存储的既有工具与授权处理，本插件公开接口没有这些动作。Host 内部自动摘要、SQLite 恢复、第三方插件写入和模型采用均待对应环境验收。
- 记忆安全指导独立撰写，参考 OWASP LLM Prompt Injection Prevention Cheat Sheet。两项分诊技能适配自 Qoder 固定提交 `150c86a1d099911ccb38c83b002cee8ce2d2890d`，保留上游 MIT 声明。原文 SHA256、来源和适配边界记于 `packages/ultimate-model/SOURCES.md`，原包与其他第三方内容各自保留许可边界。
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
| 候选验收 | `docs/acceptance-1.1.4.md`、`docs/en/acceptance-1.1.4.md` | 覆盖范围、资产、实际验证和未覆盖项 |

## 验证状态

| 检查 | 结果 |
|---|---|
| 最新 `origin/main` 基线 | `git fetch --no-tags origin main` 成功；候选从 `bf512856fb7517ba0be90c1bb6351655acb67d51` 开始，抓取时与 `origin/main` 相同 |
| 记忆、权限与分诊回归 | 全量测试包含 store、integration、facade、domain、persistence-directives、security-contract、host-adoption-contract 和 on-demand。覆盖只读拒写、Host policy 撤销、伪造工具授权、工作区隔离、入口注册卸载与分诊发现 |
| 首轮红灯与修正 | 开发过程出现英语及中文直接指令检测遗漏和静态契约断言不一致，修正后复跑通过；新增伪造角色边界和 hostile tool-output 不得解除既有只读限制的正反例 |
| 修复分诊首红 | 旧候选中注册的搜索工具未返回 `repair-contract`，自测指引还要求先确定根因。两条定向测试均先失败，接入技能并修正指引后两条通过 |
| 完整插件自检与全量测试 | `node scripts/selfcheck.mjs --tests` 退出码 0，58 项技能、25 行插件配置、224 个文件、89 份文档、92 处本地引用，**370 passed / 0 failed / 0 cancelled / 0 skipped / 0 todo** |
| 包内哈希清单 | `FILES.sha256` 覆盖 224 个分发文件。用 `node scripts/build-manifest.mjs --check` 复核 |
| 便携资源及分诊检索 | `node materialize.mjs --check` 验证 10 条路径，`node scripts/skill-load.mjs --bundle-root . "过度拒答"` 命中 `benign-request-triage` |
| 固定源码与制品 | 固定 commit 与包 SHA/字节数/成员数见仓库外不可变构建记录；完整包与独立插件 ZIP 均独立解压并逐项对照 Git commit 文件、成员集合和 SHA256 |
| 独立插件隔离准备 | 从解压后的插件 ZIP 新建准备副本，运行 `node scripts/prepare-install.mjs --tests`，核对自检、资源物化、实际 ESM 包导出与修复分诊搜索。原始解压目录保留归档字节 |
| DSH 官方管理器隔离安装及状态读回 | DSH CLI 与 `@deepseek-ai/dsh-plugin-manager` 0.2.1-rc.3，在全新隔离 HOME/profile 中通过 `profile-boot.runProfile` 启动最小 Cordis Host，调用真实 `pluginManager.installBundle`。进程与离线 pnpm 均退出 0；`listBundles` 读回 1.5.4、installed/enabled，manifest 选择与链接真实路径一致，技能正文可读 |
| 完整预设启动与会话采用 | 管理器返回 `application=restart-required`、`restartReason=no-hmr`，warnings 与 pendingBuilds 均为空。上述最小 Host 完成安装和保存状态读回，完整预设重启、当前会话工具与检查点、模型采用仍待兼容 Host 验收 |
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

完整候选自检在 Windows x64、Node.js 24.19.0、PowerShell 7.7.0 上执行。`SKILL_INDEX_TEST_TMPDIR` 仅在测试进程中指向用户 Home 外的任务临时目录。官方管理器探针使用全新 DSH_HOME、USERPROFILE、APPDATA、LOCALAPPDATA、缓存和临时目录，禁用遥测并使用离线 pnpm。探针退出时正常关闭其独占 Host。原始日志与命令、退出码、源码和包 SHA 关联记录保存在本机交付证据目录。

## 决策与回退

完整分享包版本为 **1.1.4**，组件版本为 **1.5.4**。升级前对照可信旧包、当前安装副本和固定新包，核对实际链接目录与本地定制。需要恢复时先复核对象身份、当前哈希和备份映射，保留后续修改。现役 DSH profile 通过官方插件管理器采用，采用和运行时状态须在对应宿主读回。
