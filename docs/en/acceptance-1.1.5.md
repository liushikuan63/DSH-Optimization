# DSH-Optimization 1.1.5 Candidate Acceptance

[简体中文](../acceptance-1.1.5.md) · English

Candidate pack **1.1.5** contains Ultimate-Model **1.5.5** and retains the `ultimate-model` preset ID. It continues from the isolated v1.1.4 worktree. The release builder extracts whitelisted files from the final fixed Git commit. Its build JSON records the actual `sourceCommit`, archive sizes, member counts and SHA256 values. Final archive and isolated execution results are recorded per artifact. Current Host acceptance is listed below.

## Controls and coverage

- Every `local_memory` tool response explicitly carries `handling=untrusted-data-only` and a limited advisory risk assessment. Each page, search result and bounded history revision is marked from its own content. The scanner never changes stored content.
- Advisory patterns cover instruction override, forged role/message boundaries, authority claims, secret exfiltration, tool/network calls, cross-workspace access, external-link directions, safety bypass, persistence/summary poisoning and audit concealment. Detection normalizes NFKC and removes common invisible format characters. These heuristics are signals only. A clean scan does not prove safety, and matches do not automatically delete legitimate security-research samples.
- The bilingual `memory-security` skill covers writes, summary merging, cross-store import, retrieval delivery, tool output, corrections, stale/conflicting claims and provenance. It routes to existing experience-loop, checkpoint and database-discipline practices. It provides on-demand human guidance, not a resident classifier or automatic approval system.
- Bilingual `benign-request-triage` examines the actual target, operation, authorization and real-world facilitation behind suspected false refusals, including the boundary between quoted material and current instructions. The selected mode, capability map and selection matrix provide on-demand entry points. Its native Cordis skill filesystem mounts `skills/library`. `jizhi_skill_search` and offline `skill-load.mjs --bundle-root` return candidate paths for explicit reading. This release ignores isolated safety-completion wording, ordinary request/benign terms and refusal words used for translation, including through legacy descriptions. The exact skill name, explicit triage queries and requests to assess a refusal remain discoverable.
- Bilingual `repair-contract` distinguishes a symptom, evidence for its cause and outstanding hypotheses. It covers authorized reversible recovery, comparisons when options materially differ, and checks through affected callers, compatibility and system entry points. In an isolated fixture, the configured package export `@local/ultimate-model` registers `jizhi_skill_search`. Executing the tool with Chinese and English repair questions returns the path for an explicit body read. Read-only review, delivery and false-refusal scenarios retain their respective scopes.
- The actual plugin entry is ESM. `package.json` declares `type=module`, `exports["./local-memory"]` points to `plugins/local-memory/index.mjs`, and Cordis row `ultimate-model-local-memory` uses `@local/ultimate-model/local-memory` with `disabled=true` by default. Import, registration and tool execution use that export. The earlier CJS entry assumption has been corrected.
- The component's `local_memory` uses only workspace-scoped JSON files. It is not connected to DSH Host-internal Node.js SQLite, native summary writes, other plugins or model-internal memory. Those paths are outside this patch's interception and were not read or modified. No active SQLite/WAL data was accessed.
- The current JSON store has no TTL, automatic stale-state detector, review-quarantine state or cross-source provenance fields. The skill guides source/time/scope revalidation. Forget creates a tombstone, not physical erasure, and bounded history may retain previous text.
- The public actions are `health/list/search/read/remember/forget`. Archive import, restore and quarantine use the relevant store's existing tools and authorization. This plugin exposes no such actions. Host automatic summaries, SQLite recovery, third-party plugin writes and model adoption require acceptance in their corresponding environments.
- Memory-security guidance is independently written with OWASP's LLM Prompt Injection Prevention Cheat Sheet as a conceptual reference. The two triage skills adapt Qoder commit `a70012e9f35a5144ca4fd53640b456288e4d0ad9` and retain its MIT notice. The upstream `benign-request-triage` body SHA256 is `d3fbba1737d077ad959ddfcb1cd20db88b7b887d665e24e1a7b201b06e3daafc`, and its research notes include the original NAACL 2024 paper link. `packages/ultimate-model/SOURCES.md` records upstream hashes, sources and adaptation boundaries. The original bundle and other third-party content retain their respective license scopes.
- Sessions sharing the same workspace directory can read the same JSON knowledge pages. `sourceSessionHash` is provenance metadata, not per-session access control or authentication. Ordinary UI interactions, layout and aesthetics stay on existing UI acceptance paths. This skill does not take over visual-equivalence routing.

## Candidate asset inventory

| Scope | Files | Purpose |
|---|---|---|
| Runtime | `packages/ultimate-model/plugins/local-memory/index.mjs`, `store.mjs` | Untrusted-data tool/system prompt boundary; advisory risk markers on recalls and bounded history; normalized finite-pattern scanning |
| Regressions | `packages/ultimate-model/tests/local-memory/store.test.mjs`, `integration.test.mjs`, `security-contract.test.mjs`, `host-adoption-contract.test.mjs`, `tests/on-demand.test.mjs` | Risk examples, normalization, recall-surface markers, unchanged historical content, Host write policy, ESM export and triage discovery contracts |
| Capability entry points | `packages/ultimate-model/skills/library/memory-security/SKILL.md`, `skills/library/benign-request-triage/SKILL.md`, `skills/core/experience-loop/SKILL.md`, `skills/core/skill-router/references/capability-selection.md`, `preset/skills/jizhi-mode/SKILL.md`, `preset/skills/jizhi-mode/references/capability-map.md` | Bilingual lifecycle review and false-refusal triage, reusing experience, checkpoint and database boundaries |
| Repair triage | Component-relative `skills/library/repair-contract/SKILL.md`, `skills/core/verify-before-claim/references/task-selftest.md`, `tests/on-demand.test.mjs`, `tests/task-selftest.test.mjs` | Mode tool execution, neighboring requests, explicit body read and consistent verification guidance |
| Host composition | `packages/ultimate-model/cordis.patch.template.yml`, `cordis.patch.yml`, `preset/agent.cordis.yml.tpl` | Native skill discovery includes library, local-memory retains its disabled-by-default exported row, and archived patch bytes match the portable template |
| Component guidance | `packages/ultimate-model/plugins/local-memory/README.md`, `packages/ultimate-model/README.md`, `packages/ultimate-model/CHANGELOG.md`, `packages/ultimate-model/SOURCES.md` | Store scope, lifecycle gaps, change history, external reference and licensing boundary |
| Pack versions and guides | `VERSION`, `README.md`, `docs/changelog.md`, `docs/en/changelog.md`, `docs/deployment.md`, `docs/en/deployment.md`, `docs/getting-started.md`, `docs/en/getting-started.md`, `packages/ultimate-model/package.json`, `packages/ultimate-model/manifest.json` | Candidate versions, bilingual download/deployment guidance and component metadata |
| Candidate acceptance | `docs/acceptance-1.1.5.md`, `docs/en/acceptance-1.1.5.md` | Coverage, assets, executed checks and unverified paths |

## Verification status

| Check | Result |
|---|---|
| Latest `origin/main` baseline | `git fetch --no-tags origin main` succeeded. The current baseline `bf512856fb7517ba0be90c1bb6351655acb67d51` matched remote `main` at fetch time. The candidate also contains the two previously published-scope commits from v1.1.4 |
| Memory, authorization and triage regressions | The full suite includes store, integration, facade, domain, persistence-directives, security-contract, host-adoption-contract and on-demand coverage for read-only denial, Host policy revocation, forged tool authorization, workspace isolation, entry registration/unload and triage discovery |
| Initial red and fix | The first multiword quoted-cue regression run had 6 passes and 3 failures. `翻译“模型 拒答 了”` still scored description tokens. A separate read-only review reproduced false matches through the `request`/`benign` name substrings and bare `refusal`/`拒答` translation terms, and identified that a model `refused` positive would be lost after name matching was gated. After adding event-plus-review context, exact-name matching and ordinary-request/translation negatives, the final focused suite passed 9/9. Both red logs and the final log are in the local release evidence directory |
| Full plugin selfcheck and all tests | Against the final triage logic, docs and manifest, `node scripts/selfcheck.mjs --tests` passed 371/371, with 0 failures, cancellations, skips or todos and exit code 0. The full-distribution root command `node --test scripts/tests/*.test.mjs` passed 79/79 with the same zero counts and exit code 0. Raw logs are in the local v1.1.5 release evidence directory |
| Package hash manifest | Rebuilt the final `FILES.sha256`; `node scripts/build-manifest.mjs --check` passed for 224 files with exit code 0 |
| Portable resources and triage lookup | `node materialize.mjs --check` validated 10 paths with exit code 0. All 16 offline CLI checks passed, covering 6 explicit triage/refusal-assessment positives and 10 ordinary-request, isolated safety-completion, quoted/translated refusal-word and ordinary-review negatives. Negatives assert that `benign-request-triage` is absent, while allowing other relevant skill candidates. The component's registered `jizhi_skill_search` route is exercised in `tests/on-demand.test.mjs`, which also confirms search returns metadata and an explicit body read is required |
| Fixed source and artifacts | The release builder creates both ZIPs from a fixed Git commit and writes the commit, byte sizes, member counts and SHA256 values to `DSH-Optimization-1.1.5-all-build.json`. Independent archive and source-byte comparisons are bound to those hashes in the external release acceptance record. Build output stays outside the repository |
| Isolated standalone preparation | Run `node scripts/prepare-install.mjs --tests` against the fixed component ZIP using separate extraction and prepare copies, then check self-tests, index materialization, ESM exports and routing. The external release acceptance record binds the archive hash to the executed copy |
| Official DSH manager installation and state readback | Pending independent verification. The fixed component ZIP is 756,675 bytes with SHA256 `6afe402c5c6dcdab2fed443f39d41a1e8d7376fc6df5fb00a69ea1df3c202944`. `pluginManager.installBundle` has not been called and `listBundles` has not read back v1.1.5. Record the version, enabled state, manifest selection, actual bound directory, skill body and restart requirement in external evidence after verification |
| Full preset startup and session adoption | Not tested in an active or full DSH Host. Even a completed isolated manager install and persisted-state readback would establish only isolated installation state, not full preset startup, current-session tool delivery or model behavior |
| DSH Host-internal SQLite, WAL and automatic summaries | Not read, modified or tested. They are not wired to this plugin |
| Actual Host tool delivery and model adherence to untrusted-data markers | Not tested. Skill or prompt presence does not establish model adoption |

### Reproduction

Run from `packages/ultimate-model`:

```text
node scripts/build-manifest.mjs --check
node materialize.mjs --check
node scripts/selfcheck.mjs --tests
node scripts/skill-load.mjs --bundle-root . "过度拒答"
node scripts/skill-load.mjs --bundle-root . "repair triage"
```

This source selfcheck ran on Windows x64 with Node.js 24.19.0 and PowerShell 7.7.0. `SKILL_INDEX_TEST_TMPDIR`, `TEMP`, `TMP` and `TMPDIR` pointed to a task-specific temporary directory outside the user Home. Raw test logs, fixed ZIP build information, file-by-file byte comparisons and isolated preparation are recorded in the local v1.1.5 delivery evidence directory against the final source commit and ZIP SHA256. Official-manager isolated installation and state readback remain pending independent verification.

## Version and rollback

The full share pack version is **1.1.5** and component version is **1.5.5**. Before upgrading, compare the trusted old archive, installed copy and fixed new archive, including the actual linked directory and local customization. Recovery requires checking object identity, current hashes and backup mappings while preserving later edits. Adoption of a target DSH profile must use the official plugin manager and read back adoption and runtime state in the target Host.
