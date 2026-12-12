# 首次安装与检查

[English](en/getting-started.md) | 简体中文

推荐先用完整分享包，安装插件后再按需选择通用工作规则。本指南仅使用本包实际提供的入口，不安装DSH本体、模型账号、MCP或Qoder组件。

需要 **Node.js 22+** 和可运行的 DSH Host。Ultimate-Model 1.5.5 按实际宿主接口选择分页；上下文检查点要求 Host 提供 `systemPrompt.context({ name, order, required, text })`。已核实环境为 DSH NEXT 2.0.24-next 与 `dsh-system-prompt`/`dsh-agent` 0.2.2-rc.5，这不是最低版本声明。旧 Host 缺少该 API 时检查点保持不可用且关键写操作门禁关闭。新组件和未知 Host 先在独立 profile 核验模式、工具与检查点。[1.1.5 验收](acceptance-1.1.5.md)

## 1. 选包、校验和放置

协同发布后，从 v1.1.5 发布页获取 `DSH-Optimization-1.1.5.zip` 和同名 `.zip.sha256`。只需要预设时选择 `Ultimate-Model-1.5.5.zip` 和对应侧车，按其 README 和 INSTALL-AI 安装。两个 ZIP 均包含按需的修复分诊技能。安装后可在显式选择的模式中查询 `repair triage` 并读取返回的路径。[v1.1.5 发布页](https://github.com/liushikuan63/DSH-Optimization/releases/tag/v1.1.5)

Windows PowerShell可在下载目录执行：

```powershell
Get-FileHash -LiteralPath '.\DSH-Optimization-1.1.5.zip' -Algorithm SHA256
Get-Content -LiteralPath '.\DSH-Optimization-1.1.5.zip.sha256'
node --version
```

比较64位十六进制哈希，大小写不影响结果；不一致就停止安装。校验文件证明下载一致性，下载来源与入口脚本自身仍须可信。Node最低22；本轮实测24。不需要克隆仓库或安装额外依赖来运行prepare/工作规则安装器。

把完整包解压到自己的长期目录，可以是任意可写本地盘，路径有空格时加引号。不要直接覆盖旧安装目录。结构应为：

```text
DSH-Optimization-1.1.5/
  README.md
  VERSION
  docs/                         # 本指南、使用、恢复、验收及历史
  overlays/                     # 可选全局规则与说明
  scripts/install-workflow.mjs   # 只读预演 / 显式应用
  scripts/build-release.py       # 维护者构建，不是安装入口
  packages/ultimate-model/       # 交给DSH官方管理器的完整插件目录
    INSTALL-AI.md
    FILES.sha256
    cordis.patch.template.yml
    scripts/prepare-install.mjs
```

本候选使用 `file:<绝对组件目录>` 规格。本轮 SDK 0.2.1-rc.3 与 pnpm 11.28.5 hoisted 环境会在 profile 内生成实体副本；物化的插件路径仍引用准备目录，因此请先确定长期位置，改位置后重新准备并检查实际绑定。裸目录会保存为 `link:`，已复现官方移除后仍可解析的 junction 残留。

## 2. 准备插件

进入刚解压的完整包根目录。以下示例中的占位路径需替换为自己的实际绝对路径：

```powershell
Set-Location -LiteralPath '<完整包根目录的绝对路径>'
Set-Location -LiteralPath '.\packages\ultimate-model'
node scripts/prepare-install.mjs --check
node scripts/prepare-install.mjs
node scripts/selfcheck.mjs
```

独立插件ZIP解压后直接进入 `ultimate-model` 目录，再执行后三条命令。每条都应退出0；`--check`只读验证完整性和资源，第二条只在当前插件副本生成字面绝对路径与配套清单，不修改DSH profile，第三条为静态自检。物化后的patch与清单发生预期变化，不再直接等于分发源字节；不要将这种变化当成原ZIP损坏。

## 3. 用DSH官方管理器安装

可把下面任务交给DSH，并替换插件目录路径：

> 请读取 `<插件目录绝对路径>/INSTALL-AI.md`。先检查当前 core 版本、已安装 bundle、Home/profile 同 id 覆盖、本地定制和停用项。保留我的 Home、账号、模型、MCP、其他 bundle 与经验数据。在上述目录运行 prepare，使用末行 `OFFICIAL_INSTALL_SPEC` 给出的 `file:<绝对目录>` 作为官方 `plugin_manager.install_bundle` 规格。安装后读回版本、启用状态、manifest 选择、实际 package 目录与资源路径。根据 `application`、warnings、pendingBuilds 说明采用状态，需重启时确认当前任务可中断。有影响正确性、恢复或授权的冲突先列明处理方案，正常可逆准备继续执行。完成后自检并读回实际预设与工具，未执行项按未验报告。

工具名按宿主实际目录发现，不能只凭本文拼出不存在的API。官方安装结果可能是restart-required/no-hmr；文件已写、列表有记录或测试通过，都不单独证明现役进程已重新加载。

在已安排的维护窗口正常重启后，绑定目标工作区，再显式选择 **Ultimate-Model**。不会强制切换旧会话的默认模式。浮层存在时先正常完成官方预览说明和Vision Router引导，具体见[部署排障](deployment.md)。

## 4. 可选：把通用工作规则用于各模式

需要各模式采用目标、分段验收、VibeCoding、文件归属等通用规则时，在**完整包根目录**执行。`--home`必须是自己目标DSH已有Home的绝对路径，不要照抄他人机器路径：

```powershell
node scripts/install-workflow.mjs --home '<DSH_HOME绝对路径>'
node scripts/install-workflow.mjs --home '<DSH_HOME绝对路径>' --apply
node scripts/install-workflow.mjs --home '<DSH_HOME绝对路径>'
```

先看第一条只读计划；只有计划和目标正确才执行第二条。首次追加的动作是APPEND，完整原文先备份；第三条应为KEEP。若已有不同/定制受管区块，REVIEW_UPDATE退出3且不写入，需比较后人工合并；不要删块或强制覆盖来绕过检查。它只维护AGENTS受管区块，不修改默认预设、模型、账号或hook注册。完整行为与退出码见[规则安装器说明](../overlays/README.md)。

## 5. 首次使用的完成检查

| 检查 | 怎样算通过 |
| --- | --- |
| 分发来源与字节 | 可信Release取得、ZIP哈希与对应侧车一致 |
| 插件副本 | prepare与selfcheck退出0，实际资源路径存在 |
| 宿主采用 | 官方结果无未处理错误，按需重启后当前会话确实选择Ultimate-Model |
| 原有配置 | 本地定制、停用项、账号、模型、其他bundle及个人数据保留 |
| 可选工作规则 | 安装前后备份/原字节核对，最终只读计划KEEP；新任务规则采用另验 |
| 真实小任务 | 在自己的新建工作区实际读/写/测试并核对产物及保护文件，不能只看模型自述 |

真实模型任务会使用现有账号额度。先用[使用指南](usage.md)里的受控小任务确认自己的客户端路径；本仓库的本机验收只覆盖其记录的机器、版本和任务。

升级、卸载和回退请读[部署与恢复](deployment.md)。官方停用和 `remove_bundle` 后，读回 manifest、bundle 列表、锁文件和实际 package 路径，确认依赖、选择项及包目录均清除。回退先比较当前新增内容，再用备份恢复相应改动，保留个人经验、检查点与后续用户更新。


Bili状态轮询CORS修复是完整包中的显式可选工具，先看[运行修复与回退](runtime-repairs.md)。不会随UM安装自动修改其他插件。
