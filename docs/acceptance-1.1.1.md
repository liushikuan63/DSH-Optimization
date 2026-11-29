# DSH-Optimization 1.1.1 验收

[English](en/acceptance-1.1.1.md) · 简体中文

分享包 **1.1.1** 包含 Ultimate-Model **1.5.1**，预设 ID 仍为 `ultimate-model`。本补丁交付主分支已有的派生存储门禁修补：描述只读 API 或属性不等于禁止落盘；明确的本轮仅回答、先前禁令、宿主策略与会话归属仍须约束检查点、经验和本地记忆。

## 源码验证

2026-11-29 在 Windows x64、Node.js 24.19.0 上执行。组件自检使用独立的非用户 Home 测试目录；PowerShell 回归仅操作脚本创建的临时 fixture，不读取或修改真实 DSH Home。

| 检查 | 本轮实际结果 |
| --- | --- |
| `node packages/ultimate-model/scripts/build-manifest.mjs --check` | 218 项清单通过，退出 0。 |
| `node packages/ultimate-model/scripts/selfcheck.mjs --tests` | 350 通过、0 失败、0 跳过，退出 0；覆盖三类派生存储及明确禁存的正反例。 |
| `node --test scripts/tests/*.test.mjs` | 79 通过、0 失败、0 跳过，退出 0。 |
| `pwsh -NoProfile -File packages/ultimate-model/tests/queue-scope.test.ps1` | 11 项作用域断言通过，退出 0。 |
| `pwsh -NoProfile -File packages/ultimate-model/tests/backup-file.test.ps1 -IncludeMigrationApplyFixture` | 7 项检查通过、0 失败，退出 0；包括锁定文件删除失败、释放锁恢复和迁移不覆盖反例。 |

原始测试均成功退出；日志摘要显示曾遇到控制台编码错误，已从原始日志核对计数与结构化断言，不将摘要器输出当作测试结果。

## 最终产物与安装证据

发行附件包含两个 ZIP、各自 SHA256、固定源码提交的构建 JSON，以及单独的 `DSH-Optimization-1.1.1-acceptance.json`。以验收 JSON 中的实际结果、命令、摘要和未验边界为准：构建 JSON 仅证明产物构建，不证明宿主实装。

- 独立检查 ZIP 的 CRC、路径、链接、大小写冲突、成员集合、组件清单、可移植物化模板与固定提交的逐文件字节。
- 从最终 ZIP 解出独立副本执行自检与相关回归；运行包内入口前先核对包摘要和原始清单。只在保留的解包副本运行 `scripts/prepare-install.mjs`，不物化发行源码树。
- 宿主验收须在新 Home/profile 中通过官方 bundle 管理器安装和移除，读回版本、来源、`application`、警告和待构建项。模式新建、分页和禁存分别取证；未实际执行的层次必须标为未验证，不能由静态或模拟结果替代。

不读取或迁移真实账号、凭据、用户会话和生产 profile；不停止现役宿主，不运行付费模型。[1.1.0 宿主与分页记录](acceptance-1.1.0.md)只归属旧版，不计作本补丁重跑。其他系统、未知宿主、真实供应商请求和任意第三方组合不在本轮覆盖范围内。

安装见[首次安装](getting-started.md)，升级与同 ID 覆盖检查见[部署与恢复](deployment.md)。兼容声明 `*` 不是所有宿主均已验证的保证。
