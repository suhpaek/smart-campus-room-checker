## Problem
Closes #1, closes #2.

A 121-minute request showed only "Bookings cannot exceed 120 minutes." The user was not told how long the request was or which end time would work (AC6).

## Change
- `src/lib/availability.ts`: new `tooLongReason()`. The AC2 error now says, for example, **"Booking is too long: 121 minutes requested, the maximum is 120 minutes. Choose an end time at or before 19:00."**
- `src/lib/time.ts`: `minutesToHHMM()` so the suggested end time uses the same 24-hour `HH:MM` format the form accepts (review finding T1).
- `src/lib/availability.test.ts`: TC-06 updated to the new text; TC-51–TC-57 added for 0, 120 and 121 minutes, rule order, adjacent slots and non-mutation.
- `src/App.test.tsx`: TC-58 is a UI test for 17:00–19:01 in Engineering 101 that also checks the fictional catalog is unchanged.
- `docs/practice-13/`: issues, AI review log, background-agent plan, evidence.

The following do **not** change: availability decisions, `reasonCode`, rule order, `MAX_DURATION_MIN`, `src/data/rooms.ts`.

## Test evidence
| Run | Command | Result |
|---|---|---|
| Baseline (`main`) | `npx vitest run` | 4 files, 50 passed |
| New tests vs old message | `npx vitest run` | 3 failed (TC-06, TC-53, TC-58), 55 passed, so the tests catch the regression |
| This branch | `npx vitest run` + `npx tsc -b` | all passed, type-check clean |

Logs are in `docs/practice-13/evidence/`.

## Screenshots
Before: `docs/practice-13/evidence/before-121-min.jpg`. After: `docs/practice-13/evidence/after-121-min.jpg`.

## Risks
- Low. The change affects only display text on the error path.
- Any external code that matched the old exact string would break; no such code exists in this repository.
- The "Explain availability" template for `too-long` is unchanged (follow-up).

## Review
Please review the diff against AC1–AC6. Self-approval is not allowed; merge only after a human Approve and green tests.
