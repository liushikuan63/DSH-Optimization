# DSH-Optimization

**Goal-directed work, on-demand capabilities, and evidence-backed delivery for DSH.** 让 DSH 按目标推进，按需使用能力，把结果和证据一起交付。

[![Version](https://img.shields.io/badge/version-1.1.6-blue.svg)](VERSION)
[![Plugin](https://img.shields.io/badge/Ultimate--Model-1.5.6-blue.svg)](packages/ultimate-model/package.json)
[![Node](https://img.shields.io/badge/Node.js-22%2B-green.svg)](https://nodejs.org/)
[![Verified platform](https://img.shields.io/badge/verified-Windows%20x64-lightgrey.svg)](docs/acceptance-1.1.4.md)

[English](#english) | [简体中文](#简体中文)

## English

DSH-Optimization is a community toolkit for DeepSeek Harness / DSH NEXT. It supplies an explicitly selected **Ultimate-Model preset**, optional **shared workflow rules**, and narrowly scoped repair utilities. Methods from [Qoder-Optimization](https://github.com/liushikuan63/Qoder-Optimization)—on-demand discovery, staged checks, recoverable edits and complete delivery—are adapted to the actual DSH SDK and existing skills. No additional resident classifier or model gateway is installed.

### Downloads and packages

**v1.1.6** is the current candidate and contains **Ultimate-Model 1.5.6**. It adds eight on-demand desktop, device, realtime-channel and SPA triage skills, transcript source-mapping review and the schema v3 UI measurement contract. The component manifest records the Qoder v0.4.4 source commit, local core ZIP digest, 30 Git blob hashes and 26 independent packaged-file hashes. Public Qoder ZIP verification is verified by the GitHub Releases API asset digest. The exact asset digest and byte count are recorded in `manifest.json`. Local-memory recall carries untrusted-data markers, and refusal review retains its explicit-context lookup. Host-internal SQLite, automatic summaries and target Host adoption require their own checks. [Version scope and evidence](docs/en/acceptance-1.1.6.md)

| Download / 下载 | Contents / 内容 |
| --- | --- |
| [DSH-Optimization-1.1.6.zip](https://github.com/liushikuan63/DSH-Optimization/releases/download/v1.1.6/DSH-Optimization-1.1.6.zip) | Full pack, including workflow installer, documentation and plugin |
| [Ultimate-Model-1.5.6.zip](https://github.com/liushikuan63/DSH-Optimization/releases/download/v1.1.6/Ultimate-Model-1.5.6.zip) | Standalone preset component |

The versioned links become available with the coordinated release. The release page supplies both SHA256 sidecars, the fixed source commit and acceptance record. [v1.1.6 release](https://github.com/liushikuan63/DSH-Optimization/releases/tag/v1.1.6) · [Previous v1.1.4 release](https://github.com/liushikuan63/DSH-Optimization/releases/tag/v1.1.4)

GitHub's automatic Source code downloads are source snapshots. Choose the named assets for the audited distribution. Original skill bodies retain their source languages and notices; user-facing root guides and release notes are bilingual.

### What it helps with

| Need | Included approach | Boundary |
| --- | --- | --- |
| Keep working toward a complete result | Goals, completion criteria, next actions, staged checks and VibeCoding task records | Guides model behavior; user cancellation and current authorization remain effective |
| Use relevant skills without loading everything | core/library/local metadata; the current model selects USE / SKIP / ASK / NEEDS_FACTS, then reads needed bodies | Keywords recall candidates; no extra resident classifier or model request |
| Preserve existing work | Ownership and preimage checks, read-before-edit, backups, recoverable metadata transactions and covered tool guards | Guards cover finite patterns; keep project permissions, backups and version control |
| Check which user path a change affects | Follow real consumers and reuse the nearest documented feature path; update and read back a path when its entry changes | The existing adaptive verification loop chooses scope; no second map or automatic review chain |
| Make completion claims checkable | Actual commands, exits, test/failure/skip counts and positive/negative controls | Static, fixture, live model, installed host and release-byte evidence stay separate |
| Clarify complex requests and improve prompts | Existing intent-clarification, vibe-coding and verify-before-claim workflows | Resolve material gaps; continue routine authorized work without repeated approval |
| Coordinate parallel work | Owned paths, dependency order, a single integrator and integrated validation | Uses actual host tools; arbitrary concurrent writes are not universally verified |
| Respect a no-persistence request | Explicit no-disk instructions constrain automatic saves and related persistence tools | Quotes, tool output and old history do not create new permission |
| Diagnose overlays and EPERM | Normal modal dismissal; bounded metadata retries with ownership checks; separate Node subprocess diagnostics | See recovery guidance; no forced click-through, ACL relaxation or unbounded retry |

The component contains **66 distributed skills and 25 plugin-configuration rows**. Skills load on demand. Preset ID `ultimate-model` and public `jizhi_*` tool names remain compatible.

### Get started

Requirements: a working DSH Host and **Node.js 22+**. The manifest uses `engines.dsh: "*"` and chooses the paging adapter by the Host's APIs. Context checkpoints also require `systemPrompt.context({ name, order, required, text })`. The verified baseline is DSH NEXT 2.0.24-next with `dsh-system-prompt` and `dsh-agent` 0.2.2-rc.5. This is a tested environment, not a declared minimum. If the context API is missing, checkpoint initialization remains unavailable and critical writes stay gated. Test new Host versions in a separate profile before adoption.

1. Download the ZIP and sidecar, verify SHA256, and extract to a directory you will keep.
2. In `packages/ultimate-model` of the full pack (or the standalone plugin root), run `node scripts/prepare-install.mjs --check`, then `node scripts/prepare-install.mjs` to materialize the final location.
3. Have DSH read `INSTALL-AI.md`, check existing bundles and same-ID overrides, and install the `file:<absolute-component-directory>` spec printed by prepare using official `plugin_manager.install_bundle`.
4. Check `application`, warnings and pending builds; arrange a maintenance window if adoption requires restart. Bind the workspace, then explicitly select **Ultimate-Model** for that session.
5. Optional shared rules: from the full-pack root, preview `node scripts/install-workflow.mjs --home "<ABSOLUTE_DSH_HOME>"`, then apply the reviewed plan with `--apply`.

The tested `file:` directory installation installs a package directory inside the profile. Keep the prepared source directory because materialized plugin paths reference it. Check the actual package path, version and enabled state after installation, and verify that removal clears the package path. The optional rules installer backs up existing rules and preserves customized managed blocks for review. [Getting started](docs/en/getting-started.md) provides the installation steps. [Usage](docs/en/usage.md) includes complex-task, prompt, skill-selection, parallel-work and no-persistence examples.

### Runtime repairs and acceptance

This release makes checkpoint initialization fail closed while pending, failed or cancelled, with diagnostic reporting and same-mode retry after recovery. Dynamic checkpoint state is registered through required PromptContext while stable guidance stays in its regular section. Tool callers can cancel their wait immediately without cancelling shared initialization. A Host lacking the PromptContext API leaves checkpoint support unavailable and critical writes gated.

See [1.1.6 acceptance](docs/en/acceptance-1.1.6.md) for this candidate's checks and unverified boundaries. The [1.1.4 acceptance](docs/en/acceptance-1.1.4.md), [1.1.3 acceptance](docs/en/acceptance-1.1.3.md), [1.1.2 change-impact guidance](docs/en/acceptance-1.1.2.md), [1.1.1 derived-storage repairs](docs/en/acceptance-1.1.1.md), and [1.1.0 isolated Host and paging results](docs/en/acceptance-1.1.0.md) remain historical and are not a rerun of this candidate. The exact-byte [runtime repair utilities](docs/en/runtime-repairs.md) from 1.0.0 remain optional and return `REVIEW_UPDATE` for unknown bytes. [Historical 1.0.0 evidence](docs/en/acceptance.md) applies only to that release.

### Documentation and maintenance

| Need / 用途 | English | 简体中文 |
| --- | --- | --- |
| Installation / 安装 | [Getting started](docs/en/getting-started.md) | [首次安装](docs/getting-started.md) |
| Skills, task delivery / 能力与交付 | [Usage](docs/en/usage.md) | [使用指南](docs/usage.md) |
| Updates and recovery / 升级与恢复 | [Deployment](docs/en/deployment.md) | [部署](docs/deployment.md) |
| Optional runtime repairs / 可选运行修复 | [Runtime repairs](docs/en/runtime-repairs.md) | [运行修复](docs/runtime-repairs.md) |
| Developer deadline API / 开发者限时接口 | [API](docs/en/diagnostic-deadline-api.md) | [API](docs/diagnostic-deadline-api.md) |
| Evidence and known issues / 验收与已知问题 | [Acceptance](docs/en/acceptance-1.1.6.md) | [验收报告](docs/acceptance-1.1.6.md) |
| Real model trials / 真实模型记录 | [Model validation](docs/en/real-model-validation.md) | [模型验收](docs/real-model-validation.md) |
| Version history / 版本历史 | [Changelog](docs/en/changelog.md) | [更新记录](docs/changelog.md) |

Keep trusted source separate from live copies; preserve local customization and review three-way differences before upgrades. The builder exports whitelisted public source, not Home/configuration, credentials, experience/checkpoints, sessions, private journals, binaries or diagnostic probes. Report issues with sanitized versions, steps, observed results and minimal logs.

This is a community adaptation, not an official DSH, Qoder or OpenAI release. Public visibility does not relicense the complete supplied content. See [third-party notices](THIRD-PARTY-NOTICES.md), [component sources](packages/ultimate-model/SOURCES.md) and retained licenses.

---

## 简体中文

这是面向 DeepSeek Harness / DSH NEXT 的社区工具包，包含显式选择的 **Ultimate-Model 预设**、可选的**通用工作规则**和严格限定范围的修复工具。参考 [Qoder-Optimization](https://github.com/liushikuan63/Qoder-Optimization) 的按需发现、分段检验、可恢复修改和完整交付方法，按 DSH 实际 SDK 与现有技能适配，不额外安装常驻分类模型或模型网关。

### 下载与选包

当前候选 **v1.1.6** 内含 **Ultimate-Model 1.5.6**，补齐八项桌面、设备、实时通道与 SPA 按需分诊、transcript 来源映射审查及 schema v3 UI 量测契约。组件清单记录了 Qoder v0.4.4 来源提交、本地核心 ZIP 摘要、30 个 Git 原文哈希和 26 个包内成员哈希。公开 Qoder ZIP 已由 GitHub Releases API asset digest 验证，精确摘要和字节数记录在 `manifest.json`。本地召回继续附带不可信数据标记，误拒分诊保持明确语境的检索入口。Host 内部 SQLite、自动摘要及目标宿主采用另需实测。[版本范围与验收说明](docs/acceptance-1.1.6.md)

| Download / 下载 | Contents / 内容 |
| --- | --- |
| [DSH-Optimization-1.1.6.zip](https://github.com/liushikuan63/DSH-Optimization/releases/download/v1.1.6/DSH-Optimization-1.1.6.zip) | 完整分享包，含通用工作规则安装器、文档与预设组件 |
| [Ultimate-Model-1.5.6.zip](https://github.com/liushikuan63/DSH-Optimization/releases/download/v1.1.6/Ultimate-Model-1.5.6.zip) | 独立预设组件 |

以上版本链接随协同发布生效。发布页另附两个 SHA256 侧车、固定源码提交和验收记录。[v1.1.6 发布页](https://github.com/liushikuan63/DSH-Optimization/releases/tag/v1.1.6) · [上一版 v1.1.4](https://github.com/liushikuan63/DSH-Optimization/releases/tag/v1.1.4)

GitHub 自动生成的 Source code 是源码快照，需精确验收字节时选择明确命名的资产。根目录用户指南和发布说明采用中英双语；原始技能正文保留来源语言、出处和许可。

### 能改善什么

| 你关心的问题 | 包内做法 | 使用边界 |
| --- | --- | --- |
| 做到一半丢目标、把进度当完成 | 目标、完成条件、下一步与验收证据；长/复杂任务沿用 VibeCoding 文档 | 规则指导模型；用户停止和授权范围继续有效 |
| 技能很多但不用，或上下文太重 | core/library/local 三层索引；当前模型做 USE / SKIP / ASK / NEEDS_FACTS 判断，按需读正文 | 关键词只召回候选；不增加常驻分类模型 |
| 修改前不看现状、误改已有内容 | 归属与预像检查、读后编辑、备份、可恢复元数据事务、已覆盖风险的工具守卫 | 守卫覆盖有限形式，项目权限和版本控制仍需保留 |
| 变更后不知道影响哪条真实功能路径 | 沿调用方和共享契约定位改动边界；复用最近的用户路径并选有判别力的回归 | 沿用现有自适应验收，不平行维护地图，也不自动启动检查 |
| 测试没跑却报告成功 | 分段验证、真实命令/退出码/失败与跳过计数、正反对照 | 静态、fixture、真实模型、实装与远端字节分别验收 |
| 复杂需求和提示词不清 | 复用意图澄清、提示词优化、vibe-coding 与 verify-before-claim | 明确任务继续执行；关键缺口才澄清 |
| 并行操作互相覆盖 | 文件归属、依赖顺序、唯一集成者与合并后验证 | 复用宿主实际能力；未承诺任意多代理写入无冲突 |
| 明确不保存却留下经验/快照 | 明确“不落盘”同时约束自动保存和相关持久工具 | 不把工具结果、引用或旧历史当作新授权 |
| 模式被浮层挡住、偶发 EPERM | 正常处理模态引导；元数据有限重试与归属复核；区分测试子进程限制 | 详见[排障与恢复](docs/deployment.md)，不改权限或强行穿透浮层 |

包内分发 **66 个技能、25 行组合插件配置**，技能按需加载。公开预设 id 为 `ultimate-model`，工具名称 `jizhi_*` 保持兼容。

### 首次上手

前置：已有可运行的 DSH Host，以及 **Node.js 22+**。清单使用 `engines.dsh: "*"`，加载时按 Host 接口选择分页适配器。上下文检查点还要求 `systemPrompt.context({ name, order, required, text })`。已验证基线为 DSH NEXT 2.0.24-next 和 `dsh-system-prompt`/`dsh-agent` 0.2.2-rc.5，不代表最低兼容版本。缺少该 API 时检查点会保持不可用并阻止关键写操作。未来宿主升级后先用独立 profile 验证。

1. 下载 ZIP 与对应 `.sha256`，核对哈希，解压到长期保留的目录。
2. 在完整包的 `packages/ultimate-model`（或独立插件根目录）先运行 `node scripts/prepare-install.mjs --check`，再运行 `node scripts/prepare-install.mjs`，生成最终位置的实际资源路径。
3. 让 DSH 先读 `INSTALL-AI.md`，核查现有 bundle 与同 id 覆盖，再用官方 `plugin_manager.install_bundle` 安装 prepare 输出的 `file:<组件目录绝对路径>` 规格。
4. 核查 `application`、warnings 和 pending builds；需重启时安排维护窗口。绑定工作区，再为该会话显式选择 **Ultimate-Model**。
5. 如需通用规则，在完整包根运行 `node scripts/install-workflow.mjs --home "<DSH_HOME绝对路径>"` 预演，再按审查后的计划加 `--apply`。

实测 `file:` 目录安装在 profile 内生成实体副本。物化插件路径仍引用准备好的源目录，安装后须继续保留。安装后核对实际包目录、版本和启用状态，卸载后确认该包目录已清除。可选规则安装器会备份已有规则，已定制的受管块保留审查。具体命令见[首次安装](docs/getting-started.md)。[使用指南](docs/usage.md)包含复杂任务、提示词、按需技能、并行与不落盘示例。

### 运行修复与实际验收

本版把检查点状态维护与动态 PromptContext 解耦，并将等待中的工具调用取消与共享初始化分开。初始化 pending、失败或取消期间关键写路径保持关闭；IO/超时/注册失败保留诊断，不让插件 listener 令宿主 agent 创建失败；修复后可同模式重试。Host 缺少 PromptContext 时该检查点功能明确不可用并保持门禁。

本候选以 [1.1.6 验收记录](docs/acceptance-1.1.6.md)中的实际状态为准，并区分源码回归、最终 ZIP、官方管理器部署、Host 内部 SQLite、自动摘要和模型实际采用。历史 [1.1.4 验收](docs/acceptance-1.1.4.md)、[1.1.3 验收](docs/acceptance-1.1.3.md)、[1.1.2 变更影响参考](docs/acceptance-1.1.2.md)、[1.1.1 派生存储修复](docs/acceptance-1.1.1.md)和[1.1.0 宿主与分页结果](docs/acceptance-1.1.0.md)仍只归属各自原制品。1.0.0 引入的[按哈希匹配的可选运行修复](docs/runtime-repairs.md)继续保留，遇到未知字节返回 `REVIEW_UPDATE`。[1.0.0 历史证据](docs/acceptance.md)仅归属旧版。

### 文档与维护

| Need / 用途 | English | 简体中文 |
| --- | --- | --- |
| Installation / 安装 | [Getting started](docs/en/getting-started.md) | [首次安装](docs/getting-started.md) |
| Skills, task delivery / 能力与交付 | [Usage](docs/en/usage.md) | [使用指南](docs/usage.md) |
| Updates and recovery / 升级与恢复 | [Deployment](docs/en/deployment.md) | [部署](docs/deployment.md) |
| Optional runtime repairs / 可选运行修复 | [Runtime repairs](docs/en/runtime-repairs.md) | [运行修复](docs/runtime-repairs.md) |
| Developer deadline API / 开发者限时接口 | [API](docs/en/diagnostic-deadline-api.md) | [API](docs/diagnostic-deadline-api.md) |
| Evidence and known issues / 验收与已知问题 | [Acceptance](docs/en/acceptance-1.1.6.md) | [验收报告](docs/acceptance-1.1.6.md) |
| Real model trials / 真实模型记录 | [Model validation](docs/en/real-model-validation.md) | [模型验收](docs/real-model-validation.md) |
| Version history / 版本历史 | [Changelog](docs/en/changelog.md) | [更新记录](docs/changelog.md) |

可信源码与现役副本分开保存，升级前核查旧版、本地、新版三方差异并保留定制。构建器只导出白名单公开源码，不导出Home/配置、凭据、经验/检查点、会话、私有日志、应用二进制或诊断探针。反馈时提供脱敏版本、步骤、结果与最小日志。

这是社区适配，不是DSH、Qoder或OpenAI官方发行。公开可见不等于给整个附件重新授权；来源和许可见[第三方说明](THIRD-PARTY-NOTICES.md)及[组件来源](packages/ultimate-model/SOURCES.md)。

### 其他独立分享包 / Other independent toolkits

这些仓库面向不同客户端，内容、安装方式和权限边界各自独立：

- [ClaudeCode-Optimization](https://github.com/liushikuan63/ClaudeCode-Optimization) — Claude Code 按需技能、提示 hook 与可选恢复网关。
- [Qoder-Optimization](https://github.com/liushikuan63/Qoder-Optimization) — Qoder rules、skills、hooks、commands 与 MCP 模板。
- [Codex-Optimization](https://github.com/liushikuan63/Codex-Optimization) — Codex 技能、项目规则与文档连接示例。
