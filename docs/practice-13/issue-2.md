## Problem
Only one test (TC-06) checks the 121-minute case, and it asserts the old message. Nothing guards the boundary values together with the other rules, so a future change to the duration message or rule order could slip through.

## Task
Add regression tests for the duration rule once #1 lands.

## Acceptance criteria
- [ ] 0 minutes (start = end) is rejected as an invalid interval, not as "too long".
- [ ] Exactly 120 minutes is available.
- [ ] 121 minutes is rejected with the exact new message from #1.
- [ ] Rule order is unchanged: blocked room > duration > overlap.
- [ ] Adjacent (touching) slots stay available; a 1-minute overlap stays unavailable.
- [ ] A rejected check does not mutate the room or its bookings.
- [ ] A UI test (React Testing Library) shows the new message for 17:00–19:01 in Engineering 101.
- [ ] The new tests fail against the old message and pass with the fix.

Command: `npm test` (Vitest). Use only fictional data and the fixed demo clock (08:00).

Depends on: #1. Owner: reviewer/tester. Labels: `test`, `regression`.
