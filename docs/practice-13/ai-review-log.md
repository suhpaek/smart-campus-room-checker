# AI-agent review log (Task #07)

- **Tool:** Claude Code (desktop app), model Claude Opus 5.5 (`claude-opus-5-5`)
- **Mode:** read-only review of the PR diff `p13-baseline..fix/duration-feedback` (commits `d568cf8`, `89544c2`). The reviewer did not edit files while reviewing.
- **Roles (simulated):** Security reviewer, Performance reviewer, Test reviewer.
- **Rule:** an AI claim is not accepted until it is checked against the code or a reproducible test.

## Prompt used

> Act as three read-only reviewers of this diff (security, performance, tests). For each finding give file:line, severity (high/medium/low/info), the evidence, and a suggested fix. Do not edit files. Use only the acceptance criteria AC1–AC6 and the fictional data.

## Findings

| ID | Role | File:line | Severity | Claim | Verification | Status |
|---|---|---|---|---|---|---|
| S1 | Security | `src/lib/availability.ts:37-40` | info | The message interpolates user input and could inject markup. | `durationMin`/`startMin` are integers produced by `parseTimeField` → `timeToMinutes` (regex `^\d{1,2}:\d{2}$`); `MAX_DURATION_MIN` is a constant. `ResultBanner.tsx:18` renders `result.reason` as a React text node; `grep dangerouslySetInnerHTML src` finds nothing outside `components/ui`. | **Unsupported** (no risk) |
| S2 | Security | whole diff | info | Diff adds secrets, network calls or new permissions. | `git diff p13-baseline` touches only `availability.ts` and two test files; no env, fetch or config changes. | **Confirmed safe** |
| P1 | Performance | `src/lib/availability.ts:64-66` | low | Building the message on every check adds work. | `tooLongReason` runs only inside the `durationMin > 120` branch; it is O(1) string formatting. | **Unsupported** |
| T1 | Tests / UX | `src/lib/availability.ts:38-39` | **medium** | The hint prints the latest end as `7:00 PM`, but the form only accepts 24-hour `HH:MM`. A user who types the suggested value gets "Invalid time format". | Confirmed in code: `timeToMinutes("7:00 PM")` returns `null` (`src/lib/time.ts:12-13`), and the form hint says "Use 24-hour format". | **Confirmed** → fixed in review-response commit (show `19:00`) |
| T2 | Tests | `src/lib/availability.ts:38` | low | The latest end `startMin + 120` can pass midnight and print a wrong time. | Not reachable: the branch needs `endMin - startMin > 120` and `endMin ≤ 1440`, so `startMin + 120 < 1440`. TC-53 covers a normal case. | **Unsupported** |
| T3 | Tests | `src/lib/explainAvailability.ts` (`too-long` template) | low | The "Explain availability" text still only says "split it into shorter bookings" and does not mention the latest end time. | True by reading the template, but it is outside Issue #1 scope (message text only) and not covered by an AC. | **Unverified** as a defect → follow-up issue, not this PR |
| T4 | Tests | `src/lib/availability.test.ts` | info | Do the new tests actually catch a regression? | Ran the new tests against the baseline `availability.ts`: TC-06, TC-53, TC-58 fail (`evidence/03-new-tests-against-old-code.txt`); with the fix 58/58 pass. | **Confirmed** |

## Outcome

- 1 confirmed defect (T1) → fixed on the branch, tests updated, re-run.
- 1 follow-up (T3) → proposed as a separate issue, not mixed into this PR.
- Unsupported claims (S1, P1, T2) are recorded and not acted on.
- The AI review is advisory. It does not replace the human approval required by the merge gate.
