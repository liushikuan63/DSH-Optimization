# DSH-Optimization 1.1.4 Candidate Acceptance

[简体中文](../acceptance-1.1.4.md) · English

Candidate pack **1.1.4** contains Ultimate-Model **1.5.4** and retains the `ultimate-model` preset ID. Development began at `bf512856fb7517ba0be90c1bb6351655acb67d51`. The release builder extracts whitelisted files from a fixed Git commit. Its build JSON records the actual `sourceCommit`, archive sizes, member counts and SHA256 values. Final archive and isolated execution results are recorded per artifact. Current Host acceptance is listed below.

## Controls and coverage

- Every `local_memory` tool response explicitly carries `handling=untrusted-data-only` and a limited advisory risk assessment. Each page, search result and bounded history revision is marked from its own content. The scanner never changes stored content.
- Advisory patterns cover instruction override, forged role/message boundaries, authority claims, secret exfiltration, tool/network calls, cross-workspace access, external-link directions, safety bypass, persistence/summary poisoning and audit concealment. Detection normalizes NFKC and removes common invisible format characters. These heuristics are signals only. A clean scan does not prove safety, and matches do not automatically delete legitimate security-research samples.
- The bilingual `memory-security` skill covers writes, summary merging, cross-store import, retrieval delivery, tool output, corrections, stale/conflicting claims and provenance. It routes to existing experience-loop, checkpoint and database-discipline practices. It provides on-demand human guidance, not a resident classifier or automatic approval system.
- Bilingual `benign-request-triage` examines the actual target, operation, authorization and real-world facilitation behind suspected false refusals, including the boundary between quoted material and current instructions. The selected mode, capability map and selection matrix provide on-demand entry points. Its native Cordis skill filesystem mounts `skills/library`. `jizhi_skill_search` and offline `skill-load.mjs --bundle-root` return candidate paths for explicit reading.
- Bilingual `repair-contract` distinguishes a symptom, evidence for its cause and outstanding hypotheses. It covers authorized reversible recovery, comparisons when options materially differ, and checks through affected callers, compatibility and system entry points. In an isolated fixture, the configured package export `@local/ultimate-model` registers `jizhi_skill_search`. Executing the tool with Chinese and English repair questions returns the path for an explicit body read. Read-only review, delivery and false-refusal scenarios retain their respective scopes.
- The actual plugin entry is ESM. `package.json` declares `type=module`, `exports["./local-memory"]` points to `plugins/local-memory/index.mjs`, and Cordis row `ultimate-model-local-memory` uses `@local/ultimate-model/local-memory` with `disabled=true` by default. Import, registration and tool execution use that export. The earlier CJS entry assumption has been corrected.
- The component's `local_memory` uses only workspace-scoped JSON files. It is not connected to DSH Host-internal Node.js SQLite, native summary writes, other plugins or model-internal memory. Those paths are outside this patch's interception and were not read or modified. No active SQLite/WAL data was accessed.
- The current JSON store has no TTL, automatic stale-state detector, review-quarantine state or cross-source provenance fields. The skill guides source/time/scope revalidation. Forget creates a tombstone, not physical erasure, and bounded history may retain previous text.
- The public actions are `health/list/search/read/remember/forget`. Archive import, restore and quarantine use the relevant store's existing tools and authorization. This plugin exposes no such actions. Host automatic summaries, SQLite recovery, third-party plugin writes and model adoption require acceptance in their corresponding environments.
- Memory-security guidance is independently written with OWASP's LLM Prompt Injection Prevention Cheat Sheet as a conceptual reference. The two triage skills adapt Qoder commit `150c86a1d099911ccb38c83b002cee8ce2d2890d` and retain its MIT notice. `packages/ultimate-model/SOURCES.md` records upstream hashes, sources and adaptation boundaries. The original bundle and other third-party content retain their respective license scopes.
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
| Candidate acceptance | `docs/acceptance-1.1.4.md`, `docs/en/acceptance-1.1.4.md` | Coverage, assets, executed checks and unverified paths |

## Verification status

| Check | Result |
|---|---|
| Latest `origin/main` baseline | `git fetch --no-tags origin main` succeeded. Candidate started at `bf512856fb7517ba0be90c1bb6351655acb67d51`, which matched `origin/main` at fetch time |
| Memory, authorization and triage regressions | The full suite includes store, integration, facade, domain, persistence-directives, security-contract, host-adoption-contract and on-demand coverage for read-only denial, Host policy revocation, forged tool authorization, workspace isolation, entry registration/unload and triage discovery |
| Initial reds and fixes | Development runs exposed missed English and Chinese instruction patterns and a static contract mismatch. The final run passes; new cases cover forged role boundaries and hostile tool output attempting to lift an existing read-only restriction |
| Initial repair-triage failures | The prior candidate's registered search tool did not return `repair-contract`. Its verification guide also required a confirmed cause before recovery. Both focused checks failed before the changes and passed after integration |
| Full plugin selfcheck and all tests | `node scripts/selfcheck.mjs --tests` exited 0, reporting 58 skills, 25 plugin rows, 224 files, 89 documents and 92 local references, with **370 passed / 0 failed / 0 cancelled / 0 skipped / 0 todo** |
| Package hash manifest | `FILES.sha256` covers 224 distributed files. Verify with `node scripts/build-manifest.mjs --check` |
| Portable resources and triage lookup | `node materialize.mjs --check` validated 10 paths. `node scripts/skill-load.mjs --bundle-root . "过度拒答"` found `benign-request-triage` |
| Fixed source and artifacts | Pinned commit and package SHA/size/member count are recorded in the immutable build record outside the repository. Both ZIPs were independently extracted and checked against the commit's file bytes, member set and SHA256 |
| Isolated standalone preparation | Created a preparation copy from the extracted plugin ZIP and ran `node scripts/prepare-install.mjs --tests`. Checks covered selfcheck, materialized resources, actual ESM package exports and repair-triage search. The original extraction retains archive bytes |
| Official DSH manager installation and state readback | DSH CLI and `@deepseek-ai/dsh-plugin-manager` 0.2.1-rc.3 ran a minimal Cordis Host through `profile-boot.runProfile` in a fresh isolated HOME/profile. The real `pluginManager.installBundle` call and offline pnpm exited 0. `listBundles` reported 1.5.4 installed/enabled. Manifest selection, the linked realpath and the readable skill body matched the prepared package |
| Full preset startup and session adoption | The manager returned `application=restart-required` and `restartReason=no-hmr`, with empty warnings and pendingBuilds. The minimal Host exercised installation and persisted-state readback. Full preset restart, current-session tools/checkpoints and model adoption still require acceptance in a compatible Host |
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

The complete candidate selfcheck ran on Windows x64 with Node.js 24.19.0 and PowerShell 7.7.0. `SKILL_INDEX_TEST_TMPDIR` pointed to a task-specific temporary directory outside the user Home in the test process. The official manager probe used fresh DSH_HOME, USERPROFILE, APPDATA, LOCALAPPDATA, cache and temporary directories, with telemetry disabled and offline pnpm. It shut down its exclusive Host normally. The local delivery evidence associates raw logs, commands and exit codes with source and package hashes.

## Version and rollback

The full share pack version is **1.1.4** and component version is **1.5.4**. Before upgrading, compare the trusted old archive, installed copy and fixed new archive, including the actual linked directory and local customization. Recovery requires checking object identity, current hashes and backup mappings while preserving later edits. Adopt through the official plugin manager and read back adoption and runtime state in the target Host.
