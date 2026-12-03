## Problem
When a user checks a slot longer than 120 minutes, the result banner says only:

> Unavailable — Bookings cannot exceed 120 minutes.

It does not say how long the request was, or what end time would be accepted, so the user has to work it out (AC6: invalid inputs show understandable feedback).

## Steps to reproduce
1. `npm run dev`, open http://localhost:5173 (demo clock is fixed at 08:00).
2. Select **Engineering 101**.
3. Start Time `17:00`, End Time `19:01` (121 minutes), click **Check Availability**.

**Current behavior:** `Unavailable` / `Bookings cannot exceed 120 minutes.`
**Expected behavior:** `Unavailable` / `Booking is too long: 121 minutes requested, the maximum is 120 minutes. Choose an end time at or before 7:00 PM.`

## Acceptance criteria
- [ ] AC2 unchanged: 120 minutes is available, 121 minutes is unavailable (`reasonCode: "too-long"`).
- [ ] The message states the requested duration, the 120-minute limit and the latest valid end time.
- [ ] Rule order, booking decisions and the fictional room/booking data are unchanged (AC5).
- [ ] All existing tests pass; TC-06 is updated to the new text.

## Scope
Small, safe change: only the validation message in `src/lib/availability.ts` (+ the test asserting its text). No change to `src/data/rooms.ts`.

Related: #2 (regression test). Owner: author. Labels: `bug`, `ux`, `good first issue`.
