# Smart Campus Room Availability Checker (Assignment #04)

A small React app for checking room availability. It uses a fictional catalog of 6 rooms, each with its own capacity, equipment, blocked status and bookings. You filter rooms by number of attendees and required equipment, pick one, and check whether a time slot is free.

There is no login, payment, live API or database. The current time is fixed at **08:00** (`DEMO_NOW_MIN` in `src/data/rooms.ts`), so every result can be reproduced.

**Author:** Zhenissova Aruzhan, 24B031782

## Requirements

- Node.js 20 or newer (tested with Node 26.10), npm 10+

## Setup and run

```bash
npm install          # install dependencies
npm run dev          # start the dev server, open the printed http://localhost:5173 URL
npm run build        # type-check (tsc -b) and build to dist/
npm run preview      # serve the production build
```

## Tests

```bash
npm test                          # run all 50 tests once (Vitest)
npm test -- --reporter=verbose    # list every test by name
npx tsc -b                        # type-check only
```

| File | Tests | What it covers |
|---|---|---|
| `src/lib/availability.test.ts` | TC-01 to TC-21 | Original AC1–AC5 regression tests: past and invalid times, 120 vs 121 minutes, blocked room, touching vs overlapping intervals, no mutation, time parsing |
| `src/lib/filters.test.ts` | TC-22 to TC-32 | F1–F5: exact vs insufficient capacity, ALL-of equipment, blocked room, empty result, each room uses its own bookings, no mutation, catalog integrity |
| `src/lib/explainAvailability.test.ts` | 10 tests | Mock "Explain availability" adapter: one template per reason code, input validation, no invented facts |
| `src/App.test.tsx` | TC-33 to TC-38 | UI and integration tests (React Testing Library + jsdom): empty state, filtering, room switching refreshes the result, blocked room, a hidden selection is cleared, invalid input |

## Structure

```
src/
├── data/rooms.ts                 fictional room catalog + fixed demo clock
├── lib/
│   ├── availability.ts           booking rules AC1–AC5: checkAvailability, overlaps, types
│   ├── filters.ts                room filtering F1–F2: matchesCapacity, hasAllEquipment, filterRooms
│   └── time.ts                   time parsing and formatting, one shared field validator
├── components/booking/           presentation only (no business rules)
│   ├── RoomFilters.tsx           attendees input + equipment checkboxes
│   ├── RoomCatalog.tsx           matching room cards + empty state (F4)
│   ├── AvailabilityForm.tsx      time fields + result + actions
│   ├── TimeField.tsx, ResultBanner.tsx, StatusBadge.tsx
│   ├── RoomSchedule.tsx          selected room details + its bookings
│   └── AppHeader.tsx, BookingRules.tsx
└── App.tsx                       state and wiring only; the result is derived, not stored
```

## Team workflow (Practice #13)

- `main` is protected by convention: every change goes through an issue → feature branch → pull request → human review.
- Never push directly to `main`; merge only after a human approval and a green `npm test` run.
- Workflow evidence (issues, PR description, reviews, test logs) lives in `docs/practice-13/`.

## Versions

- Initial version: git tag `a04-initial` (Practice #08 final state)
- Final version: git tag `a04-final`
- Compare them with `git diff a04-initial a04-final -- src`
