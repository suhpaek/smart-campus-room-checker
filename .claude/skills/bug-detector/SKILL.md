---
name: bug-detector
description: Diagnose bugs in existing code using acceptance criteria and failing tests. Use when reviewing the Smart Campus booking application.
---

# Bug Detector

The YAML frontmatter declares the name and trigger description.
The Markdown body specifies the debugging workflow.

## Procedure

1. Read acceptance criteria, code, and observed failure.
2. Reproduce with the smallest deterministic input.
3. Identify the likely root cause and relevant lines.
4. Separate confirmed defects from hypotheses.
5. Suggest a minimal fix, but do not edit code yet.
6. Propose a regression test and expected result.
7. Output: defect | evidence | root cause | fix | test.

## Rules

- Quote the exact failing test ID, its input, the expected value and the actual value.
- Point to the file and line of the root cause; do not guess lines you have not seen.
- Label anything not proven by a test or by the code as "Hypothesis".
- The fix must be the smallest change that satisfies the acceptance criteria; no refactoring.
- Never claim that tests pass unless you ran them and can show the terminal output.

## Output format

| Defect | Evidence | Root cause | Minimal fix | Regression test |
|--------|----------|------------|-------------|-----------------|
