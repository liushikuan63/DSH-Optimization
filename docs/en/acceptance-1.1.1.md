# DSH-Optimization 1.1.1 acceptance

[简体中文](../acceptance-1.1.1.md) · English

Share pack **1.1.1** includes Ultimate-Model **1.5.1**, retaining preset ID `ultimate-model`. This patch distributes the derived-persistence repair already on main: describing a read-only API or property does not prohibit disk writes, while explicit answer-only scope, earlier restrictions, Host policy and session ownership still constrain checkpoints, experience and local memory.

## Source verification

Executed on November 29, 2026, on Windows x64 with Node.js 24.19.0. Component self-checks used an independent test directory outside the user Home. PowerShell regressions operated only on script-created temporary fixtures, without reading or modifying the real DSH Home.

| Check | Actual result in this run |
| --- | --- |
| `node packages/ultimate-model/scripts/build-manifest.mjs --check` | 218 manifest entries verified; exit 0. |
| `node packages/ultimate-model/scripts/selfcheck.mjs --tests` | 350 passed, 0 failed, 0 skipped; exit 0. Includes positive and negative cases for all three derived stores and explicit no-persistence scope. |
| `node --test scripts/tests/*.test.mjs` | 79 passed, 0 failed, 0 skipped; exit 0. |
| `pwsh -NoProfile -File packages/ultimate-model/tests/queue-scope.test.ps1` | 11 scope assertions passed; exit 0. |
| `pwsh -NoProfile -File packages/ultimate-model/tests/backup-file.test.ps1 -IncludeMigrationApplyFixture` | 7 checks passed, 0 failed; exit 0. Includes locked-file deletion failure, recovery after releasing the lock and refusal to overwrite a migration destination. |

The test processes exited successfully. Console encoding errors affected the log-summary step; counts and structured assertions were checked against the original logs rather than inferred from the summary output.

## Final artifacts and installation evidence

Release assets include two ZIPs, their SHA256 sidecars, a build JSON identifying the fixed source commit, and a separate `DSH-Optimization-1.1.1-acceptance.json`. Use the acceptance JSON for actual outcomes, commands, digests and unverified boundaries. The build JSON establishes artifact construction only, not Host installation.

- Independently check ZIP CRC, paths, links, case collisions, member sets, component manifests, portable materialization templates and every file's bytes against the fixed commit.
- Run checks and relevant regressions from independent copies extracted from the final ZIPs. Verify archive digests and original manifests before executing package entry points. Run `scripts/prepare-install.mjs` only in a retained extracted copy, never in the release source tree.
- Host acceptance requires a new Home/profile and the official bundle manager for installation and removal, reading back version, source, `application`, warnings and pending builds. Session creation, paging and no-persistence behavior require separate evidence. Any layer not actually exercised must remain unverified; static or simulated results cannot replace it.

No real accounts, credentials, user sessions or production profiles are read or migrated. No active Host is stopped and no paid model is used. [1.1.0 Host and paging results](acceptance-1.1.0.md) apply only to that release, not a rerun of this patch. Other operating systems, unknown Hosts, real provider requests and arbitrary third-party combinations are outside this run's coverage.

See [first installation](getting-started.md) and [deployment and recovery](deployment.md) for same-ID overrides. The `*` compatibility declaration does not mean every Host has been verified.
