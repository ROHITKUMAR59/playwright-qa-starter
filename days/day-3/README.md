# Day 3: Parallel runs, flaky tests, reports and CI

**Goal:** your tests run in parallel on GitHub and you can explain a failure from its report.

## Agenda (90 minutes)

| Minutes | Topic | Open |
|---|---|---|
| 5 | Recap and questions from Day 2 | |
| 15 | Workers and `fullyParallel`; one user per test | `playwright.config.ts`, `tests/day-3/01-reliable.spec.ts` |
| 20 | Flaky tests: one-time reads, fixed sleeps, shared data; exercises 1–3 | `npm run day3` |
| 10 | Retries, traces, HTML report, `test.step`, tags | `npm run report` |
| 25 | GitHub Actions: read the workflow, push, open the run and download the report | `.github/workflows/playwright.yml` |
| 15 | SDET roadmap, questions, what comes next | `docs/roadmap.md` |

## Do it yourself: run on GitHub

1. Make your copy with **Use this template** and clone it.
2. Change the name in one test, then:
   ```bash
   git add -A
   git commit -m "my first CI run"
   git push
   ```
3. Open your repository's **Actions** tab and open the run.
4. Download the `playwright-report` artifact, unzip it and open `index.html`.
5. Now break an assertion, push again, and find the reason in the report.

## Remember

- `retries` hides flakiness; it does not fix it. A "flaky" mark in the report is a bug to fix.
- A test must pass alone, in any order, and next to copies of itself:
  `npx playwright test --project=solutions --repeat-each=5`
- CI uses `npm ci`, so commit `package-lock.json`.
- Big suites can be split across machines with `--shard=1/4`.

## Homework

1. Add your repository link and a green run to your resume or LinkedIn.
2. Add an `@smoke` tag to three tests and run only those: `npx playwright test --grep @smoke`.
3. Stretch: run the workflow as two shards with a
   [matrix](https://playwright.dev/docs/test-sharding).

## Done when

- `npm run day3` shows everything passing.
- Your own repository has a green Actions run.
- You can name three causes of flaky tests and the fix for each.
