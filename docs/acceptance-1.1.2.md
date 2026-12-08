# DSH-Optimization 1.1.2 验收

[English](en/acceptance-1.1.2.md) · 简体中文

分享包 **1.1.2** 包含 Ultimate-Model **1.5.2**，预设 ID 仍为 `ultimate-model`。本版在既有 `verify-before-claim` / `task-selftest` 闭环中加入按需的变更影响与功能路径参考，帮助从真实消费者和共享契约选取适当回归。它没有增加常驻路由、Hook、模型评审、后台任务、运行时权限或 Host 装载行为。

## 源码验证

2026-12-08 在 Windows x64、Node.js 24.19.0 和 PowerShell 7.7.0 上执行。组件测试使用 `D:\UserData\pstack-delivery-20261208-01a255d0\dsh\source-tests` 下的独立临时目录，不读取或修改真实 DSH Home。原始日志和退出码保存在交付证据目录。

| 检查 | 本轮实际结果 |
| --- | --- |
| `node packages/ultimate-model/scripts/build-manifest.mjs --check` | 219 项组件清单通过，退出 0。 |
| `node packages/ultimate-model/scripts/selfcheck.mjs --tests` | 350 通过、0 失败、0 跳过，退出 0。覆盖技能实时发现、作用域、持久化边界、事务恢复和新参考的静态引用。 |
| `node --test scripts/tests/*.test.mjs` | 79 通过、0 失败、0 跳过，退出 0。 |
| `pwsh -NoProfile -File packages/ultimate-model/tests/queue-scope.test.ps1` | 11 项作用域断言通过，退出 0。 |
| `pwsh -NoProfile -File packages/ultimate-model/tests/backup-file.test.ps1 -IncludeMigrationApplyFixture` | 7 项检查通过、0 失败，退出 0；包含锁定文件恢复和迁移目标已存在时保留源与目标的反例。 |

测试日志中的路径均属于本轮创建的交付临时目录。没有把静态清单或隔离 fixture 结果当作真实 Host、模型网络或用户路径证据。

## 最终产物与独立检查

发布附件包含完整分享包和独立插件包、各自 SHA256 侧车、固定源码提交的构建 JSON，以及 `DSH-Optimization-1.1.2-acceptance.json`。验收 JSON 记录实际归档大小、摘要、成员检查、命令退出码和未验证边界。

- 从固定提交在仓库外新目录构建双 ZIP。构建器检查组件清单、便携 patch、归档 CRC、路径安全和公开文件白名单。
- 独立验收者从最终 ZIP 解压到新的隔离目录，核对 CRC、成员集合、大小写冲突、组件 `FILES.sha256`、本地链接和 `verify-before-claim` 到新参考的入口引用，再运行包内静态自检。解压目录不作为 DSH Home，也不执行真实模型请求。
- 归档检查完成后才发布，远端资产应再次查回并逐字节比较本地冻结包和 SHA256 侧车。

## 宿主与用户路径边界

本版没有重复执行真实 DSH Host 安装、重启、会话创建、工具分页、模型回合或派生存储事件。本机真实 DSH 部署属于当前交付的另一验收阶段，由协调者在独立目标环境执行。静态检查和隔离测试不能替代官方 Bundle Manager 实装、现役进程采用或真实用户路径。真实账号、凭据、生产 profile、付费模型请求和其他平台不在本轮范围内。

安装、升级和回退步骤见[部署与恢复](deployment.md)，下载与准备步骤见[首次安装](getting-started.md)。兼容声明 `*` 仍不表示所有 Host 都已验证。
