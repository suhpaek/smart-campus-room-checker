# Practice #13: Team workflow and collaboration (Smart Campus)

- **Author:** Zhenissova Aruzhan, 24B031782
- **Class time:** Thursday, 14:00–17:00
- **AI tool:** Claude Code (desktop app), model Claude Opus 5.5 (`claude-opus-5-5`)
- **Repository:** https://github.com/suhpaek/smart-campus-room-checker (public)
- **Live demo (Bolt publish):** https://smart-campus-room-av-en75.bolt.host
- **Baseline commit:** `c5407f2` (tag `p13-baseline`) on `main`
- **Feature branch:** `fix/duration-feedback`
- **Pull request:** https://github.com/suhpaek/smart-campus-room-checker/pull/3 (merged)
- **Final commit on `main`:** `6a490e2` (merge of PR #3, approved head `2a4a1d7`)

## Evidence matrix

| Step | ID / reference | Evidence |
|---|---|---|
| Issue #1 | [#1](https://github.com/suhpaek/smart-campus-room-checker/issues/1): improve feedback for duration > 120 | labels `bug`, `ux`; current behavior, expected behavior, acceptance criteria |
| Issue #2 | [#2](https://github.com/suhpaek/smart-campus-room-checker/issues/2): 121-minute regression test | labels `test`, `regression`; depends on #1 |
| Branch | `fix/duration-feedback` | created from `c5407f2`; nothing pushed directly to `main` |
| Commit | `d568cf8` | fix: new too-long message (Refs #1) |
| Commit | `89544c2` | test: TC-51–TC-58 (Refs #2) |
| Commit | `c2f5a64` | fix: 24-hour hint after AI review finding T1 |
| Commit | `80183e5`, `5367099` | docs, evidence and this report |
| Commit | `c06ff70` | review response: `tooLongReason` made private, TC-60 midnight edge |
| Pull request | [#3](https://github.com/suhpaek/smart-campus-room-checker/pull/3) | "Closes #1, closes #2"; problem, files, tests, risks, before/after screenshots |
| AI review | [PR comment](https://github.com/suhpaek/smart-campus-room-checker/pull/3#issuecomment-7376146408), `ai-review-log.md` | 3 roles, file:line, severity, confirmed/unverified/unsupported |
| Human review | reviewer `llifwx` on PR #3 | 2 comments: [exported helper trusts arguments](https://github.com/suhpaek/smart-campus-room-checker/pull/3#issuecomment-7376318449) → fixed in `c06ff70`; [Explain text inconsistent](https://github.com/suhpaek/smart-campus-room-checker/pull/3#issuecomment-7376319290) → follow-up [#4](https://github.com/suhpaek/smart-campus-room-checker/issues/4). Formal **Approve** by `llifwx` on `2a4a1d7` |
| Test result | `evidence/01…04-*.txt` | baseline 50/50 → new tests vs old code 3 failed → 59/59 → after review 60/60 |

## Test table (expected vs observed)

| Test | Input (room, start–end, now = 08:00) | Expected | Observed |
|---|---|---|---|
| TC-51 | test room, 15:00–15:00 (0 min) | unavailable, `outside-hours` | PASS |
| TC-05 / TC-52 | 14:00–16:00 / 17:00–19:00 (120 min) | available | PASS |
| TC-06 / TC-53 | 14:00–16:01 / 17:00–19:01 (121 min) | unavailable, "Booking is too long: 121 minutes requested, the maximum is 120 minutes. Choose an end time at or before 16:00 / 19:00." | PASS |
| TC-54 | 09:30–11:31 (121 min, also overlaps Lecture A) | `too-long` (rule order unchanged) | PASS |
| TC-55 | blocked room, 17:00–19:01 | blocked reason "Maintenance" | PASS |
| TC-56 | 14:00–16:00 touches; 11:00–13:00 touches both; 10:59–12:59 overlaps by 1 min | available / available / unavailable | PASS |
| TC-57 | rejected 121-minute check | room and bookings deep-equal before/after | PASS |
| TC-58 (UI) | Engineering 101, 17:00–19:01 | banner shows new message; `ROOMS` unchanged | PASS |
| TC-59 | suggested end "19:00" | parses back to 1140 minutes | PASS |
| TC-60 | 22:00–24:00 / 21:59–24:00 | available / hint "23:59" (never after midnight) | PASS |
| Overlap, blocked, adjacent (TC-07–TC-14, TC-20, TC-39) | existing fixtures | unchanged decisions | PASS |
| Full suite | `npx vitest run` | baseline 50 passed → final 60 passed | 60 passed, 0 failed |
| Type-check | `npx tsc -b` | no errors | no errors |
| Regression proof | new tests against old `availability.ts` | must fail | 3 failed (TC-06, TC-53, TC-58), as intended |

Manual check in the browser (dev server, Engineering 101, 17:00–19:01): before the fix the banner said "Bookings cannot exceed 120 minutes." (`evidence/before-121-min.jpg`); after the fix it shows the new message (`evidence/after-121-min.jpg`).

## Merge gate (Task #09) — review decision checklist

| Gate | Status |
|---|---|
| Issue is clear and linked to the PR | ✅ #1, #2 linked ("Closes") |
| Diff is focused; no secrets or unrelated changes | ✅ 3 source/test files + docs; secret grep clean |
| Required tests pass and evidence is visible | ✅ 60/60, logs committed |
| Reviewer questions are answered | ✅ both comments answered (fix `c06ff70`, follow-up #4) |
| Human reviewer approves before merge | ✅ `llifwx` approved `2a4a1d7`; merged pinned to that head |

**Decision: MERGE.** Every gate was satisfied before the merge:
1. `llifwx` approved commit `2a4a1d7`.
2. The tests were re-run on that exact commit (60/60, `tsc -b` clean).
3. PR #3 was merged with a merge commit, pinned to the approved head.
4. Merge commit on `main`: **`6a490e2`** (2026-12-03). Issues #1 and #2 were closed automatically by "Closes #1, closes #2".
5. On `main` after the merge: 60/60 tests (`evidence/06-main-after-merge-tests.txt`). Final history is in `evidence/06-final-history.txt`.
6. Still open: follow-up #4 (Explain text), on purpose.

## Screenshots

### Before the fix: 121-minute request

![Before the fix: 121-minute request](evidence/before-121-min.jpg)

### After the fix (final, 24-hour hint)

![After the fix (final, 24-hour hint)](evidence/after-121-min.jpg)

### Issue tracking: issues list (#1, #2 closed; #4 follow-up open)

![Issue tracking: issues list (#1, #2 closed; #4 follow-up open)](evidence/gh-01-issues-list.jpg)

### Issue #1: problem, steps, expected behavior, acceptance criteria

![Issue #1: problem, steps, expected behavior, acceptance criteria](evidence/gh-02-issue-1.jpg)

### PR #3: description, linked issues, reviewer llifwx

![PR #3: description, linked issues, reviewer llifwx](evidence/gh-03-pr-3-description.jpg)

### PR #3: AI-agent review log comment

![PR #3: AI-agent review log comment](evidence/gh-04-pr-3-ai-review.jpg)

### PR #3: human reviewer comments (llifwx)

![PR #3: human reviewer comments (llifwx)](evidence/gh-05-pr-3-reviewer-comments.jpg)

### PR #3: author responses (fix c06ff70, follow-up #4)

![PR #3: author responses (fix c06ff70, follow-up #4)](evidence/gh-06-pr-3-author-responses.jpg)

### PR #3: Approve by llifwx, merged as 6a490e2

![PR #3: Approve by llifwx, merged as 6a490e2](evidence/gh-07-pr-3-approved-merged.jpg)

### Final commit history on main

![Final commit history on main](evidence/gh-08-commit-history-main.jpg)

## Reflection

Splitting the work into an issue, a branch and a PR kept the change small and easy to check. The diff touches one message and its tests; booking logic and data stayed the same, and the tests prove it (TC-57, TC-58). Writing acceptance criteria in the issue first made the tests easy to derive (0 / 120 / 121 minutes, rule order, non-mutation).

The human review found two more points: an exported helper that trusted its inputs (fixed and pinned by TC-60), and a remaining inconsistency that we moved to a follow-up issue (#4) instead of growing this PR. The AI review step caught a real usability bug that the author missed: the hint said "7:00 PM" but the form only accepts "19:00" (T1). The same review also produced claims that were not true (a performance cost, a past-midnight hint). Checking each claim against the code before acting kept those out of the codebase. AI review is useful as a second pair of eyes, but only with verification and a human approval before merge.
