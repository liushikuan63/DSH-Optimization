# 来源与许可边界

本包是用户提供的 Ultimate-Model 1.4.3-review.2 的本地审查衍生版。原始 ZIP SHA256：`730c69584c7cd57a953782533459d00503c00e40a2a661414125a1a374110b67`。原始源码包含 dsh-liangshen / Jizhi 来源，未附覆盖全部原始内容的统一许可；本说明不替原作者重新许可。公开分发来自本次用户明确授权，既有来源声明保留。

Public 授权不等于统一开源许可。当前未为整个包设定统一许可证；原始内容、维护贡献和第三方内容的权利分别保留。Qoder 方法来源的 MIT 声明保留在下方，不将它扩张到其他文件。js-yaml MIT 声明见 `vendor/LICENSE.js-yaml`；分页与预设来源见 `preset/lib/NOTICE`。

## 本轮适配的最近更新

- Qoder-Optimization [v0.0.30](https://github.com/liushikuan63/Qoder-Optimization) 的本机和远端 main 均为 `33386f97bba86a852d90c9ade14222024d91adaa`（2026-11-07 核验）。参考其按需可读技能目录、事务式派生元数据和只读 fold 不接触源 WAL 的方法。
- Qoder-Optimization v0.4.0 固定提交 `150c86a1d099911ccb38c83b002cee8ce2d2890d` 的两项 MIT 技能适配为 DSH `skills/library`。`benign-request-triage` 原文 SHA256 为 `6f950be203c2d06b7f887219d9b39ba0208096a7e45a213b38d5ea2b028ac8dd`，适配 DSH 的 Host、记忆和引用数据边界。`repair-contract` 原文 SHA256 为 `9e0c8b86388d19883df16ac4706dce266d2c2c3867ba6b63d1fe2a56f163067d`，适配为双语修复分诊，与 DSH 的调用方验证和按需检索接线。两者的许可全文见下方。[上游误拒分诊](https://github.com/liushikuan63/Qoder-Optimization/blob/150c86a1d099911ccb38c83b002cee8ce2d2890d/skills/benign-request-triage/SKILL.md) · [上游修复分诊](https://github.com/liushikuan63/Qoder-Optimization/blob/150c86a1d099911ccb38c83b002cee8ce2d2890d/skills/repair-contract/SKILL.md)
- DSH 1.1.5 的误拒分诊候选源固定为 Qoder-Optimization 完整提交 `e01e633f481d37d1da8fe5011017ec417172ebf9`（v0.4.2 候选）；其 Windows/跨平台核心 ZIP SHA256 为 `b0553de4ea4d48de5c6f6be2a5c0de15ea83fdd39bdd7e84bcab6d8707fdd08c`。公开 Release 可用后，该固定源码包为 [Qoder-Optimization v0.4.2](https://github.com/liushikuan63/Qoder-Optimization/releases/tag/v0.4.2)。上游 `benign-request-triage/SKILL.md`、`references/research-notes.md` 和 `references/examples.md` 的 SHA256 分别为 `00a8b80a175da0b94f25101b25979e20e12bd133465d442e4c4b10b7fd04c7c7`、`3577dac4b933336ff42c04647593313e62beaec4cdc4061b9febb8d2db20d34e` 和 `38403d3bb748d62e51923d70d0901dee82d7d58603ea155ef2027ef2589a78d6`。DSH 保留 Host/平台策略、记忆与引用数据及不自动触发边界，并补充拒绝发生层级的诊断。随包提供的两个引用文件逐字节来自上述固定提交；基准研究只支持群体层面设计，不用于断定单次拒绝的根因。上游 `repair-contract/SKILL.md` 在该提交字节不变，SHA256 为 `9e0c8b86388d19883df16ac4706dce266d2c2c3867ba6b63d1fe2a56f163067d`。来源链接：[上游误拒分诊](https://github.com/liushikuan63/Qoder-Optimization/blob/e01e633f481d37d1da8fe5011017ec417172ebf9/skills/benign-request-triage/SKILL.md) · [上游研究笔记](https://github.com/liushikuan63/Qoder-Optimization/blob/e01e633f481d37d1da8fe5011017ec417172ebf9/skills/benign-request-triage/references/research-notes.md) · [上游正反例](https://github.com/liushikuan63/Qoder-Optimization/blob/e01e633f481d37d1da8fe5011017ec417172ebf9/skills/benign-request-triage/references/examples.md) · [上游修复分诊](https://github.com/liushikuan63/Qoder-Optimization/blob/e01e633f481d37d1da8fe5011017ec417172ebf9/skills/repair-contract/SKILL.md)
- Codex 本地 `local-development-delivery` 与 `derived-metadata-transactions` 方法：按影响更新文档，独立安装最终 ZIP，区分 SDK/替身与现役进程；并发回退先移入自有 stage 再核验对象。这里只记录方法版本关联，不分发个人规则、记忆或运行配置，也不声称属于 OpenAI 官方发行更新。
- Cursor `plugins/pstack` [固定提交 ecaecf2a4bcdf75d2e0ebfcd3a20dcdbcb2320a8](https://github.com/cursor/plugins/tree/ecaecf2a4bcdf75d2e0ebfcd3a20dcdbcb2320a8/pstack)：仅概括适配 `blast-radius`、`create-verification-skill`、`maintain-verification-skill` 的变更影响边界、功能路径查回和既有路径维护思想。DSH 参考为独立改写，不复制该项目代码或技能正文；上游 pstack 声明 MIT，本包权利与其他许可保持分立。
- OWASP [LLM Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)（2026-12-11 在线查阅）：参考其直接/间接注入、RAG/记忆与工具结果污染、多语言/不可见字符、权限边界等风险分类。此包仅独立归纳防护原则并实现有限启发式提示，不复制其正文或代码，不把标签/正则声称为强制安全边界；工具和写入权限仍由 Host 执行时契约负责。
- DSH 复用已有小内核、只读实时发现和检查点，不额外移植 Qoder hook、SQLite governor、自动续跑或后台监听。已有压缩插件的阈值与行为仍须现场核对；不声称扩大 provider 原生上下文。

Qoder 方法来源采用以下 MIT 声明：

```text
MIT License

Copyright (c) 2026 liushikuan63

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
