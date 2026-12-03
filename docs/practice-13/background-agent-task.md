# Background-agent task for Issue #2 (Task #08) — hypothetical

This is a written design only. No paid or background agent was run.

## Task prompt given to the agent

> Add regression tests for Issue #2 (121-minute duration feedback) in the Smart Campus Room Availability Checker.
> Work on a new branch `agent/issue-2-duration-tests` created from `main`. Use only the fictional data in `src/data/rooms.ts` and a fixed clock (`NOW = 8 * 60`).
> Cover 0, 120 and 121 minutes, blocked room > duration > overlap order, adjacent vs 1-minute-overlap slots, non-mutation, and one UI test for 17:00–19:01 in Engineering 101.
> Do not change booking logic or data. Return a diff, the full `npm test` output and a PR description. Do not merge and do not deploy.

## Boundaries

| Item | Allowed | Forbidden |
|---|---|---|
| Files (write) | `src/lib/availability.test.ts`, `src/App.test.tsx` | everything else, especially `src/lib/availability.ts`, `src/data/rooms.ts`, `package.json`, lockfile, CI config, `.claude/` |
| Files (read) | whole repository | `.env*`, any credential file |
| Commands | `git status/diff/log/switch -c/add/commit`, `npm ci`, `npm test`, `npx vitest run`, `npx tsc -b` | `git push --force`, push to `main`, `git merge`, `npm publish`, `npm install <new pkg>`, any deploy command, `curl`/`wget` to external hosts |
| Network | npm registry during `npm ci` only | production APIs, databases, email/chat, secrets managers |
| Runtime | isolated cloud sandbox / container, Node 20+, max 15 minutes, max 3 test runs | access to the developer's machine or other repositories |
| Secrets | none provided | reading, printing or creating tokens/keys |
| Git | one feature branch, commits referencing `#2` | direct commits to `main`, merging its own PR, rewriting history |

## Required outputs

1. Branch `agent/issue-2-duration-tests` pushed to the remote.
2. `git diff main...agent/issue-2-duration-tests` limited to the two test files.
3. Full test log (`npx vitest run --reporter=verbose`) and `npx tsc -b` result.
4. Proof the new tests fail on the old message and pass with the fix.
5. Draft pull request with: problem, changed files, test evidence, risks, "Refs #2".

## Human approval gate

1. A human reviewer reads the diff and checks: only allowed files changed, no secrets, assertions are exact (`toEqual`), data untouched.
2. The reviewer re-runs `npm ci && npm test` locally or in CI. Agent logs alone are not accepted as proof.
3. At least one human **Approve** is required; the agent cannot approve or merge.
4. If any check fails, the PR stays open with a "NO MERGE" comment listing the blocker.

## Rollback

- Before merge: close the PR and delete the agent branch. `main` is untouched.
- After merge: `git revert <merge-commit>` on a new branch → PR → review → merge. No force-push to `main`.
- Re-run `npm test` on `main` after the revert and record the commit ID.
