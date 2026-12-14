# Deployment, updates, and recovery

Candidate pack 1.1.6 contains Ultimate-Model 1.5.6 with preset ID `ultimate-model`. Both final archives will come from the same fixed commit, identified by the release build record and SHA256 sidecars. Qoder v0.4.4 is pinned to commit `1039ae379c2bbd5cab2c105a224d7868d2ecc81d`, with local core ZIP SHA-256 `0de58f6cc0c0d5e94668ad1e7bd61a33fd2603300d65c52f620b37333124452a`; public Release byte readback remains pending. With the mode selected, query `jizhi_skill_search` for the eight specialist desktop, device, realtime-channel and SPA triage skills or `repair triage`, then read the returned path. Refusal review uses explicit-context lookup. Table measurements follow schema v3 and an independent coverage manifest. Memory-recall risk markers supply heuristic evidence. Host-internal SQLite and automatic summaries require storage-specific verification. The previously verified Host/API baseline is DSH NEXT 2.0.24-next with `dsh-system-prompt`/`dsh-agent` 0.2.2-rc.5. This candidate's acceptance record identifies source bytes, package hashes, isolated preparation and executed checks. Full preset startup, current-session adoption and model behavior require acceptance in a compatible Host. [1.1.6 candidate acceptance](acceptance-1.1.6.md) · [Historical 1.1.5 acceptance](acceptance-1.1.5.md)

[简体中文](../deployment.md) · English

Historical0.1.3: this release added bilingual documentation only. It retains the frozen Ultimate-Model 1.4.3-review.6 code/ZIP and existing acceptance evidence; it does not rerun 311/16 tests, SDK/UI, installation, or paid models. See the [acceptance report](acceptance.md) and [real model record](real-model-validation.md) for exact layers and limitations.

## Prepare the final installation directory

Use the official bundle-manager flow and retain the complete plugin directory. The archive's expression-based patch is portable source. The Host compatibility preflight needs the materialized literal paths, so run the package preparation entry in the final directory before importing it:

```text
node scripts/prepare-install.mjs --check
node scripts/prepare-install.mjs
```

These commands run inside the plugin directory. Follow the [package installation instructions](../../packages/ultimate-model/INSTALL-AI.md). Moving an installed directory requires preparation at the new location and checking the manager's actual binding.

In the SDK 0.2.1-rc.3 / pnpm 11.28.5 / hoisted official-manager comparison, a bare absolute directory was saved as `link:<directory>`. The node_modules junction remained resolvable after manager disable/remove and shutdown of the isolated `runProfile` process. Use the `file:<absolute-directory>` spec printed by prepare instead. It installs the package into a physical profile `node_modules` directory. The post-install routing fixture passed 17/17. After official disable/remove, the manifest, lockfile and bundle list no longer referenced the package. Its directory disappeared. A fresh isolated `runProfile` and a Node process started after shutdown both reported `MODULE_NOT_FOUND`. The manager does not run this package's preparation entry. Choose and prepare a durable source directory before installation. Even with a profile-local package copy, materialized resource paths rely on keeping the prepared source for later updates or recovery. Check the actual spec and removal behavior before adopting other SDK/pnpm versions.

For other SDK versions and installation modes, check the actual installed directory, resource paths and removal behavior. Installation results such as `restart-required/no-hmr` are not proof that the running process has already adopted the change.

## Optional global workflow rules

The complete share package installs optional global rules separately from the plugin. From the complete package root, preview the explicitly named existing Home first:

```text
node scripts/install-workflow.mjs --home <ABSOLUTE_DSH_HOME>
```

The default plan is read-only. Add `--apply` only when the target and plan are correct. The installer appends its managed block and first keeps a complete backup of the original file. It does not change the default preset, register another hook, or alter model/account settings. A different or locally customized managed block returns `REVIEW_UPDATE` and is preserved for comparison; an update package is not authorization to replace personal rules. See the [workflow installer contract](../../overlays/README.md).

The standalone plugin ZIP supplies the preset's own workflow guidance, not this complete-package installer. File installation and runtime adoption remain separate checks.

## Incremental updates and composed configuration

Compare the trusted old package, current installed files, and new package before updating. Automatic replacement is appropriate only for a current file that still matches its traceable old version. Preserve customized or additional files, unknown sources, and concurrent changes for review. Do not overwrite global AGENTS, credentials, model/MCP configuration, other bundles, or personal state.

Home layers can override bundle rows with the same id. Keep disabled personal presets; the id alone is not proof that a row should be deleted. When migrating a known old managed observer, save the full file and per-row preimages, and retain local choices such as automaticReview/automaticSnapshot.

Disable a duplicated preset guard only after the global guard has been checked for the same version/contract and its actual coverage verified. Name or presence alone is not equivalence. Unknown old code stays under review; do not automatically remove new protection. Bounded foreground authorization must bind the real execution and share single-use consumption; provider presence or tool arguments cannot manufacture authorization.

`list_bundles`, a disk version, and `Tool.listTools` each report a limited view. None alone proves healthy execution or the adoption of every optional capability.

## Diagnose EPERM at the correct boundary

Identify the exact file, phase, object identity, bytes, and possible occupant. Retry a transient publication only within a finite bound while the expected object/content still matches. A held native dependency, a permission error, or a replaced target is not solved by unbounded retries. Do not change ACLs or stop another task to force progress.

Record cleanup failures separately from publication failures. Already committed metadata must not be combined with a directory rollback that creates mixed generations. Preserve recovery directories and records when concurrent data prevents safe restoration. The multi-file protocol is recoverable at application level, not atomic across arbitrary filesystems.

A separate recorded boundary involved Node 24's default test runner spawning a child in a Windows read-only sandbox. Default `node --test` produced `spawn EPERM`. The same single file passed all four fixture tests with:

```text
node --test --test-isolation=none calculator.test.mjs
```

It stayed in the same read-only sandbox and included a negative case where writing a protected file had to fail. The option changes Node's test-process organization; it does not disable the OS sandbox. Confirm support in the installed Node version's `--help` before using it. Shared state can affect multiple files, and a suite depending on process isolation cannot simply be treated as equivalent. See the [recorded Node 24.19 CLI option](https://nodejs.org/download/release/v24.19.0/docs/api/cli.html#--test-isolationmode).

Check the actual child exit, test count, failures, and skips. The real tool path returned `isError=false` even when a child command exited 1. Dispatch success or absence of a tool exception is not a passing test. The third controlled task's later 13-test RED/GREEN chain is separate from the four-test compatibility fixture.

## Modal guidance and mode selection

If a mode button is blocked, identify the foreground modal. DSH's preview dialog normally releases page inert after its Continue action. Vision Router's Later action suppresses only the current page; refresh or another page can show the introduction again. Its normal close button or supported Escape path persists the seen state.

Do not remove the plugin, disable vision, change CSS, remove inert, or force-click the background to hide the guidance. Selecting a workspace may create a session using its default mode. Bind the intended workspace first, then explicitly select Ultimate-Model and verify that session's actual composition.

## Uninstall, restore, and runtime health

Disabling a bundle only clears its selection and leaves the installed dependency. Use official `remove_bundle`, then read back the profile manifest, bundle list, lockfile, package resolution path and any independent Home registrations. The tested manager clears the profile copy installed with a `file:` spec. Earlier bare-directory or `link:` installs may leave a junction after the manager reports successful removal, so check its realpath, package identity, version, prepared source bytes and local customizations. With a verified matching source, reinstall `file:<same prepared source directory>` through the manager in the same profile, confirm the installed directory is now under the profile, then disable, remove and read back the result. Preserve conflicting local changes for review. Uninstalling the bundle does not delete user experience/checkpoint stores or later-added content. Restore by comparing the current preimage with the relevant backup. Keep recovery data on conflict; do not replace later user updates with a whole old snapshot. Arrange a confirmed maintenance window before a restart that can affect active work.

The accepted deployment/cleanup snapshot and later runs must remain separate. The preceding run recorded a clean end at 00:13:07.396 UTC; a later run started at 2026-11-07T00:13:13.189Z. It had the same static manifests/configuration and three startup health events, but a read-only snapshot at 00:25:04.281 UTC also recorded 12 errors: 1 account-read renderer error, 10 OTHER renderer errors, and 1 host.session error. The bounded technical classification is complete. It found no explicit UM/jizhi, module-load, broken, EPERM, authentication, rate-limit, owned-path, or owned-session markers, but error name/code/HTTP status could not be extracted. The cause remains **UNDETERMINED**; absent markers do not exclude a relationship. The check did not read chats, journals, or account contents and did not restart DSH. Do not infer who initiated the earlier restart, call the current run error-free, or explain every later error as the previously known account entry. Startup health and unchanged files do not establish healthy account/session behavior; see the [snapshot boundary](acceptance.md#runtime-snapshots-and-later-observations) and investigate only within the authorized scope.

Only the recorded Windows x64 scope was exercised. Other platforms and installation modes remain subject to their own acceptance. Workflow guidance and finite tool guards cannot replace project permissions, version control, backups, ownership checks, and review of actual edits. A successful interception test does not establish that every script, deletion, or logic error is controlled.
