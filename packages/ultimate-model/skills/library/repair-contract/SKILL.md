---
name: repair-contract
description: "修复分诊与修复范围。判断这是症状还是根因、该先止血还是修根因，或同一模块反复打补丁需要重构评估时使用。Repair triage, symptom or root cause, reversible recovery, repair scope, affected callers."
---

# 修复分诊与验收范围

需要判断一个缺陷修到哪里、如何恢复服务或怎样验证多个调用方时，从实际失败入口开始。只读评审沿用户指定的评审范围处理。单纯提交、推送或发布使用 `ship-clean-pr`。明确的小修可以直接改并运行相关检查。

1. 记录预期、现象、触发条件和首个失败证据。沿调用路径找出证据支持的原因，标出假设和仍不确定的环节。保存或分享证据前移除凭据、个人信息和无关数据。
2. 根因未明时，若当前授权涵盖且风险可控，可先备份、回滚或做可逆止血。保护用户定制和并发改动，记录恢复方法，读回结果后继续定位。恢复成功只证明该措施改变了现象。当前任务若限定只读，就用只读观测；现有授权没有涵盖的生产变更、数据删除或对外操作须另行处理。
3. 仅在有实质不同的选项时比较。说清取舍如何影响调用方、复发风险、可逆性或验证成本。只有一条充分且已授权的路线就直接推进。如果缺失事实会改变范围、正确性或授权，先核实可查证的事实，再询问必要的一项。
4. 改动前明确目标、不变量、受影响的调用方和兼容入口。修复后重跑原失败场景，检查正常对照、相邻失败边界和旧输入。共享契约变动沿实际调用方验到系统入口，按项目执行相关测试、静态检查或构建，记录命令、退出码、跳过和未验范围。安装包或宿主变更还需在对应制品和环境中读回结果。按影响面选择检查可参阅[变更影响与功能验收路径](../../core/verify-before-claim/references/change-impact-and-functional-paths.md)。

例如，升级后某个导出文件打不开，用户已授权在工作副本恢复上一版模板。先保留失败样本并在副本回滚，记录同一输入能否重新打开。只有当模板差异或读写两端的回归证据支持归因时，才据此改共享格式。验收同时检查旧文件读取、新文件写入及受影响的导入入口。

## English

Start at the failing entry point. Record the expected and observed behavior and the first sanitized failure. Trace the affected call path and distinguish a supported root cause from an open hypothesis. When the cause is uncertain, current authorization may cover a reversible recovery or rollback. Preserve local changes, check the recovered state, record its limits and continue investigating. A successful rollback is evidence about the symptom.

Compare options only when the choice changes the impact, risk, reversibility or cost of verification. Proceed with the sufficient authorized path. Establish the affected callers, compatibility requirements and recovery method before editing. Exercise the original failure, a working control, old inputs and the system entry points used by those callers. Record applicable test, build and static-check commands, exit codes, skips and unverified boundaries. Use the existing review or delivery workflow for requests confined to those activities.

本技能按 Qoder-Optimization 的 MIT 许可适配。固定版本与许可全文见[来源声明](../../../SOURCES.md)。
