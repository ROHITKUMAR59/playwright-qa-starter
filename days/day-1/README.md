# Day 1: Setup, locators and assertions

**Goal:** you can write a UI test that finds elements the way a user does and never sleeps.

## Agenda (90 minutes)

| Minutes | Topic | Open |
|---|---|---|
| 10 | What Playwright is; where automation fits next to manual testing | |
| 15 | Setup check, project tour, first run, UI mode | `npm run check`, `tests/day-1/01-first.spec.ts` |
| 10 | TypeScript you need today: `const`, strings, `async`/`await`, arrays | `support/users.ts` |
| 20 | Locators: role, label, text, test id; filtering; strict mode | `tests/day-1/02-locators.spec.ts`, `03-tasks.spec.ts` |
| 10 | Assertions that wait and retry; why `waitForTimeout` is wrong | `tests/day-1/03-tasks.spec.ts` |
| 20 | Exercises 1, 2 and 4 in class, the rest if time allows | `npm run day1` |
| 5 | Break a test on purpose and read it in the trace viewer | `npm run report` |

## Remember

- Choose a locator in this order: `getByRole`, `getByLabel`, `getByText`, then `getByTestId`.
- Every action and `expect(locator)` call needs `await`.
- A locator that matches two elements stops the test. Narrow it with `filter()`.
- UI mode (`npm run ui`) shows one project at first. Tick `exercises` in the filter to see your tasks.
- Add `test.only(...)` to run one test while you work, and remove it before you commit.
- `npx playwright codegen http://127.0.0.1:4320` records clicks into code
  (start `npm run app` first). Use it to find locators, then clean the code up.

## Homework

1. Finish exercises 3, 5 and 6, and any other left over.
2. Write your own test: an empty "New task" shows the error `Title must be 1 to 100 characters`.
3. Read: [Locators](https://playwright.dev/docs/locators) and
   [Assertions](https://playwright.dev/docs/test-assertions).

## Done when

- `npm run day1` shows everything passing.
- You can explain why there is no `waitForTimeout` anywhere, although tasks load slowly.
