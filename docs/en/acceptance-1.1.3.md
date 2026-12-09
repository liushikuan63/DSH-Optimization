# DSH-Optimization 1.1.3 acceptance

[简体中文](../acceptance-1.1.3.md) · English

Share pack **1.1.3** includes Ultimate-Model **1.5.3** and keeps preset ID `ultimate-model`. This release repairs the lifecycle between context-checkpoint readiness, caller cancellation and prompt registration. Critical writes remain fail-closed while initialization is pending or failed. Registration, I/O and timeout failures remain diagnosable and can retry in the same mode. Dynamic checkpoint state uses the Host PromptContext API while stable guidance continues to use the section API, so ordinary rendering does not advance the protected generation.

The local environment showed DSH NEXT **2.0.24-next**, with `dsh-system-prompt` and `dsh-agent` **0.2.2-rc.5**. The minimum compatible version remains unspecified, and Host installation acceptance is recorded separately. Checkpoints require `systemPrompt.context({ name, order, required, text })`. If that API is missing, checkpoint support remains unavailable and the critical-write gate stays closed.

## Source verification

Checks ran on December 8, 2026 (Asia/Shanghai) on Windows x64 with Node.js **24.19.0** and PowerShell **7.7.0**. Tests used an external temporary evidence directory and did not read or modify DSH Home. Logs and exit codes remain in the local delivery evidence directory and are excluded from the share pack.

| Check | Actual result in this run |
| --- | --- |
| `node packages/ultimate-model/scripts/build-manifest.mjs --check` | 219 component-manifest entries passed; exit 0. |
| `node packages/ultimate-model/scripts/selfcheck.mjs --tests` | 359 passed, 0 failed, 0 cancelled, 0 skipped, 0 todo; exit 0. Includes checkpoint-pending, cancellation, failure-recovery and gate regressions. |
| `node --test scripts/tests/*.test.mjs` | 79 passed, 0 failed, 0 cancelled, 0 skipped, 0 todo; exit 0. |
| `pwsh -NoProfile -File packages/ultimate-model/tests/queue-scope.test.ps1` | 11 scope assertions passed; exit 0. |
| `pwsh -NoProfile -File packages/ultimate-model/tests/backup-file.test.ps1 -IncludeMigrationApplyFixture` | 7 checks passed; exit 0. Includes the counterexample that preserves source and destination when a migration target already exists. |
| `git -c core.whitespace=cr-at-eol diff --check` | Exit 0. The component directory preserves CRLF through `.gitattributes`, so the check follows that line-ending convention. |

## Final artifacts and independent checks

Release assets include the full distribution and standalone plugin ZIPs built from a fixed source commit, their SHA256 sidecars, a build JSON and `DSH-Optimization-1.1.3-acceptance.json`. The attached JSON records the source commit, archive sizes and SHA256 digests, member and manifest checks, command exit codes and unverified boundaries.

- Both ZIPs are built from the fixed commit in a new directory outside the repository. The builder uses the public allowlist and checks the component manifest, portable patch and archive CRC.
- Independent extractions verify member sets, safe paths, case collisions, CRC, `FILES.sha256`, correspondence to source bytes and package-local links. The standalone plugin archive also runs its packaged self-check.
- Publish after the artifact checks, then download the remote assets and compare them byte-for-byte with the frozen local archives and SHA256 sidecars.

## Host installation and user-path boundary

Host installation, adoption by the active profile, runtime readback, real sessions and tool calls remain **unverified** for this release. The current environment has no callable `plugin_manager.install_bundle` tool or DSH CLI, so the official manager entry point cannot be invoked here. Static checks, source tests and independent ZIP checks each verify their own layer. Host installation and a real user path require separate acceptance.

Real model and provider requests have no acceptance coverage in this run. Accounts, credentials, sessions and production profiles were outside the review scope. Other Host versions, operating systems and third-party combinations remain unverified. See [deployment and recovery](deployment.md) for installation and rollback, and [first installation](getting-started.md) for package selection.
