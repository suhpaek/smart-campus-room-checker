---
name: regression-tester
description: Derive and run regression tests from acceptance criteria. Use after a bug fix in the Smart Campus booking application, or when asked which tests are missing.
---

# Regression Tester

## Procedure

1. Derive tests from acceptance criteria: list each AC and at least one test ID per AC.
2. Use a fixed clock (pass "now" as a value, never read the real time) and a fresh fixture per test.
3. Assert exact results (`toBe` / `toEqual`), including boundary values such as 120 vs 121 minutes and touching endpoints.
4. Assert non-mutation: compare the input with a `structuredClone` taken before the call.
5. Run tests only if a terminal tool is available (for Vitest: `npx vitest run`).
6. Report unexecuted tests honestly: mark them "NOT RUN" and never write "tests passed" without real terminal output.

## Output format

| AC | Test ID | Input | Expected | Status (PASS / FAIL / NOT RUN) |
|----|---------|-------|----------|--------------------------------|
