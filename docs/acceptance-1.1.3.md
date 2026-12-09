# DSH-Optimization 1.1.3 验收

[English](en/acceptance-1.1.3.md) · 简体中文

分享包 **1.1.3** 包含 Ultimate-Model **1.5.3**，保留预设 ID `ultimate-model`。本版修复上下文检查点 readiness、取消等待与提示注册之间的生命周期问题。初始化尚未就绪或失败时，关键写入继续 fail-closed；注册失败、IO 异常和超时可诊断并允许同模式重试。检查点动态状态使用 Host PromptContext，稳定提示继续使用 section API，避免普通渲染推进受保护代次。

本机观察到的 DSH NEXT 为 **2.0.24-next**，`dsh-system-prompt` 和 `dsh-agent` 为 **0.2.2-rc.5**。最低兼容版本仍未界定，本版宿主实装状态单独记录。检查点要求 Host 提供 `systemPrompt.context({ name, order, required, text })`；缺少时功能保持不可用且关键写门禁保持关闭。

## 源码验证

2026-12-08（Asia/Shanghai）在 Windows x64、Node.js **24.19.0** 和 PowerShell **7.7.0** 上执行。测试使用仓库外临时证据目录，不读取或修改 DSH Home。运行日志和退出码保存在本机交付证据目录，不随分享包分发。

| 检查 | 本轮实际结果 |
| --- | --- |
| `node packages/ultimate-model/scripts/build-manifest.mjs --check` | 219 项组件清单通过，退出 0。 |
| `node packages/ultimate-model/scripts/selfcheck.mjs --tests` | 359 通过、0 失败、0 取消、0 跳过、0 todo，退出 0；包含检查点 pending、取消、失败恢复和门禁回归。 |
| `node --test scripts/tests/*.test.mjs` | 79 通过、0 失败、0 取消、0 跳过、0 todo，退出 0。 |
| `pwsh -NoProfile -File packages/ultimate-model/tests/queue-scope.test.ps1` | 11 项作用域断言通过，退出 0。 |
| `pwsh -NoProfile -File packages/ultimate-model/tests/backup-file.test.ps1 -IncludeMigrationApplyFixture` | 7 项检查通过，退出 0；包含迁移目标已存在时保留源与目标的反例。 |
| `git -c core.whitespace=cr-at-eol diff --check` | 退出 0。组件目录通过 `.gitattributes` 保留 CRLF；检查按该行尾约定执行。 |

## 最终产物与独立检查

发布附件包含固定源码提交的完整分享包和独立插件 ZIP、各自 SHA256 侧车、构建 JSON 与 `DSH-Optimization-1.1.3-acceptance.json`。附件 JSON 记录源码提交、归档字节数和 SHA256、成员及清单检查、实际命令退出码和未验证边界。

- 两个 ZIP 均从固定提交在仓库外新目录构建。构建器使用公开白名单，并检查组件清单、便携 patch 和归档 CRC。
- 最终归档在独立目录解包，核对成员集合、安全路径、大小写冲突、CRC、组件 `FILES.sha256`、源码字节对应和包内链接。独立插件包再运行包内自检。
- 构建和归档验收完成后发布；再下载远端附件并逐字节核对本地冻结副本与 SHA256 侧车。

## 宿主实装与用户路径边界

本版 Host 实装、活动 profile 采用、运行时读回、真实会话与工具调用均为**未验证**。当前环境没有可调用的 `plugin_manager.install_bundle` 工具或 DSH CLI，官方管理器实装入口无法从本轮执行环境调用。静态检查、源码测试和独立 ZIP 检查分别证明对应层级的状态，Host 安装与真实用户路径仍待单独验收。

真实模型和供应商请求的验收范围为空；账号、凭据、会话及生产 profile 未纳入本轮。其他 Host 版本、操作系统和第三方插件组合仍待覆盖。安装、升级和回退步骤见[部署与恢复](deployment.md)，选包步骤见[首次安装](getting-started.md)。
