# DSH-Optimization 1.1.2 acceptance

[简体中文](../acceptance-1.1.2.md) · English

Share pack **1.1.2** includes Ultimate-Model **1.5.2** and keeps preset ID `ultimate-model`. This release adds an on-demand change-impact and functional-path reference to the existing `verify-before-claim` / `task-selftest` loop. It helps select proportionate regressions from real consumers and shared contracts. It adds no resident routing, hooks, model review, background task, runtime permission, or Host-loading behavior.

## Source verification

Executed on December 8, 2026, on Windows x64 with Node.js 24.19.0 and PowerShell 7.7.0. Component tests used independent temporary directories under `D:\UserData\pstack-delivery-20261208-01a255d0\dsh\source-tests`. They did not read or modify the real DSH Home. Original logs and exit codes are retained in the delivery evidence directory.

| Check | Actual result in this run |
| --- | --- |
| `node packages/ultimate-model/scripts/build-manifest.mjs --check` | 219 component-manifest entries verified; exit 0. |
| `node packages/ultimate-model/scripts/selfcheck.mjs --tests` | 350 passed, 0 failed, 0 skipped; exit 0. Covers live skill discovery, scope, persistence boundaries, transaction recovery and static reference integrity. |
| `node --test scripts/tests/*.test.mjs` | 79 passed, 0 failed, 0 skipped; exit 0. |
| `pwsh -NoProfile -File packages/ultimate-model/tests/queue-scope.test.ps1` | 11 scope assertions passed; exit 0. |
| `pwsh -NoProfile -File packages/ultimate-model/tests/backup-file.test.ps1 -IncludeMigrationApplyFixture` | 7 checks passed, 0 failed; exit 0. Includes locked-file recovery and the counterexample that preserves source and destination when a migration target already exists. |

All test paths point to temporary delivery fixtures created for this run. Static manifests and isolated fixtures are not treated as evidence of a live Host, model wire, or user path.

## Final artifacts and independent checks

Release assets include the full distribution and standalone plugin ZIPs, their SHA256 sidecars, a build JSON identifying the fixed source commit, and `DSH-Optimization-1.1.2-acceptance.json`. The acceptance JSON records archive sizes, digests, member checks, command exit codes and unverified boundaries.

- Build both ZIPs from the fixed commit in a new directory outside the repository. The builder checks the component manifest, portable patch, archive CRC, safe paths and the public allowlist.
- An independent validator extracts the final ZIPs into new isolated directories and checks CRC, member sets, case collisions, component `FILES.sha256`, local links and the `verify-before-claim` entry pointing to the new reference. It then runs the package static self-check. The extracted directories are not DSH Homes and no real model request is made.
- Publish only after archive checks finish, then fetch the remote assets and compare them byte-for-byte with the frozen local archives and SHA256 sidecars.

## Host and user-path boundary

This release does not rerun a live DSH Host installation, restart, session creation, tool paging, model turn or derived-storage event. Local live DSH deployment is a separate acceptance stage handled by the coordinator in its target environment. Static checks and isolated tests cannot replace official Bundle Manager installation, adoption by a running process or a real user path. Real accounts, credentials, production profiles, paid model requests and other platforms are outside this run.

See [deployment and recovery](deployment.md) for installation, update and rollback steps, and [first installation](getting-started.md) for download and preparation. The `*` compatibility declaration does not mean every Host has been verified.
