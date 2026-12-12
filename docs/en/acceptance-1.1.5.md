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
- Memory-security guidance is independently written with OWASP's LLM Prompt Injection Prevention Cheat Sheet as a conceptual reference. The two triage skills adapt Qoder commit `e01e633f481d37d1da8fe5011017ec417172ebf9` and retain its MIT notice. The upstream `benign-request-triage` body SHA256 is `00a8b80a175da0b94f25101b25979e20e12bd133465d442e4c4b10b7fd04c7c7`, and the source-pinned research notes and examples ship with the component. Benchmark evidence supports population-level counterexamples, not a diagnosis for one refusal. `packages/ultimate-model/SOURCES.md` records upstream hashes, sources and adaptation boundaries. The original bundle and other third-party content retain their respective license scopes.
- Sessions sharing the same workspace directory can read the same JSON knowledge pages. `sourceSessionHash` is provenance metadata, not per-session access control or authentication. Ordinary UI interactions, layout and aesthetics stay on existing UI acceptance paths. This skill does not take over visual-equivalence routing.

## Candidate asset inventory

| Scope | Files | Purpose |
|---|---|---|
| Runtime | `packages/ultimate-model/plugins/local-memory/index.mjs`, `store.mjs` | Untrusted-data tool/system prompt boundary; advisory risk markers on recalls and bounded history; normalized finite-pattern scanning |
| Regressions | `packages/ultimate-model/tests/local-memory/store.test.mjs`, `integration.test.mjs`, `security-contract.test.mjs`, `host-adoption-contract.test.mjs`, `tests/on-demand.test.mjs` | Risk examples, normalization, recall-surface markers, unchanged historical content, Host write policy, ESM export and triage discovery contracts |
| Capability entry points | `packages/ultimate-model/skills/library/memory-security/SKILL.md`, `skills/library/benign-request-triage/SKILL.md`, `references/examples.md` and `references/research-notes.md`, `skills/core/experience-loop/SKILL.md`, `skills/core/skill-router/references/capability-selection.md`, `preset/skills/jizhi-mode/SKILL.md`, `preset/skills/jizhi-mode/references/capability-map.md` | Bilingual lifecycle review and false-refusal triage, reusing experience, checkpoint and database boundaries |
| Repair triage | Component-relative `skills/library/repair-contract/SKILL.md`, `skills/core/verify-before-claim/references/task-selftest.md`, `tests/on-demand.test.mjs`, `tests/task-selftest.test.mjs` | Mode tool execution, neighboring requests, explicit body read and consistent verification guidance |
| Host composition | `packages/ultimate-model/cordis.patch.template.yml`, `cordis.patch.yml`, `preset/agent.cordis.yml.tpl` | Native skill discovery includes library, local-memory retains its disabled-by-default exported row, and archived patch bytes match the portable template |
| Component guidance | `packages/ultimate-model/plugins/local-memory/README.md`, `packages/ultimate-model/README.md`, `packages/ultimate-model/CHANGELOG.md`, `packages/ultimate-model/SOURCES.md` | Store scope, lifecycle gaps, change history, external reference and licensing boundary |
| Pack versions and guides | `VERSION`, `README.md`, `docs/changelog.md`, `docs/en/changelog.md`, `docs/deployment.md`, `docs/en/deployment.md`, `docs/getting-started.md`, `docs/en/getting-started.md`, `packages/ultimate-model/package.json`, `packages/ultimate-model/manifest.json` | Candidate versions, bilingual download/deployment guidance and component metadata |
| Candidate acceptance | `docs/acceptance-1.1.5.md`, `docs/en/acceptance-1.1.5.md` | Fixed-source and per-file hashes, coverage, artifacts, executed checks and unverified paths |

## Verification status

| Check | Result |
|---|---|
| Latest `origin/main` baseline | This run's `git fetch --no-tags origin main` succeeded. `origin/main` is `bf512856fb7517ba0be90c1bb6351655acb67d51`. Before this round's changes, the 1.1.5 candidate baseline `1139d5782b3c47c79d622793242086c86223e188` was 6 commits ahead and 0 behind |
| Memory, authorization and triage regressions | The full suite includes store, integration, facade, domain, persistence-directives, security-contract, host-adoption-contract and on-demand coverage for read-only denial, Host policy revocation, forged tool authorization, workspace isolation, entry registration/unload and triage discovery |
| Initial red and fix | The first multiword quoted-cue regression run had 6 passes and 3 failures. `翻译“模型 拒答 了”` still scored description tokens. A separate read-only review reproduced false matches through the `request`/`benign` name substrings and bare `refusal`/`拒答` translation terms, and identified that a model `refused` positive would be lost after name matching was gated. After adding event-plus-review context, exact-name matching and ordinary-request/translation negatives, an independent CLI run passed 22/22 (8 positive and 14 negative cases). The full test suite also executes the registered `jizhi_skill_search` caller entry. |
| Full plugin selfcheck and all tests | This run's `node scripts/selfcheck.mjs --tests` passed 374/374 with 0 failures, cancellations, skips or todos and exit code 0. The full-distribution root command `node --test scripts/tests/*.test.mjs` passed 79/79 with the same zero counts and exit code 0 |
| Package hash manifest | Rebuilt `FILES.sha256`; `node scripts/build-manifest.mjs --check` passed for 226 files, including the research notes and examples, with exit code 0 |
| Portable resources and triage lookup | `node materialize.mjs --check` validated 10 paths with exit code 0. The independent offline CLI suite passed 22/22, covering 8 exact-name, explicit-triage or refusal-assessment positives and 14 ordinary-request, isolated safety-completion, quoted/translated refusal-word and ordinary-review negatives. Negatives assert that `benign-request-triage` is absent while allowing other relevant candidates. `tests/on-demand.test.mjs` checks refusal-layer distinctions, cited-file hashes, the registered `jizhi_skill_search` caller route, and metadata-only results followed by explicit body reading |
| Fixed source and artifacts | After the candidate documentation and component gates pass, build the plugin ZIP and full pack from this run's fixed Git commit. Build JSON records the source commit, archive bytes, member count and SHA256. Independent archive verification binds the results to those hashes outside the repository |
| Isolated standalone preparation | Run `node scripts/prepare-install.mjs --tests` on an extracted copy of this run's plugin ZIP and a separate preparation copy. Check self-tests, materialized resources, ESM exports and routing. The external candidate-acceptance record binds the archive hash to the executed copy |
| Official DSH manager installation and state readback | Install the exact new plugin ZIP in a fresh isolated profile, read back its state, exercise route positives/negatives, then disable/remove it and verify fresh-process cleanup. Bind this evidence to the final ZIP SHA. Complete Host, session and model evidence stays separate |
| Full preset startup and session adoption | Not tested in an active or full DSH Host. The isolated manager returned `application=restart-required` and `restartReason=no-hmr`. Full preset restart, current-session tool delivery and model behavior still require a compatible Host |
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

The final source selfcheck ran on Windows x64 with Node.js 24.19.0 and PowerShell 7.7.0. `SKILL_INDEX_TEST_TMPDIR`, `TEMP`, `TMP` and `TMPDIR` pointed outside the user Home. Test logs, 22 offline route results, fixed ZIP build information, per-file byte comparisons and isolated manager acceptance are recorded against the final source commit and ZIP SHA256 in the local `dsh-1.1.5-triage-release-20261212-r2` evidence directory.

## Version and rollback

The full share pack version is **1.1.5** and component version is **1.5.5**. Before upgrading, compare the trusted old archive, installed copy and fixed new archive, including the actual source, installed directory and local customizations. Recovery requires checking object identity, current hashes and backup mappings while preserving later edits. Adoption of a target DSH profile must use the official plugin manager and read back adoption and runtime state in the target Host.
