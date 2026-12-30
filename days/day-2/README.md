# Day 2: Page objects, fixtures, saved login and API tests

**Goal:** your tests are short, sign in cheaply, and set up data through the API.

## Agenda (90 minutes)

| Minutes | Topic | Open |
|---|---|---|
| 5 | Recap and questions from Day 1 | |
| 15 | Page Object Model: what goes in a page object, what stays in the test | `pages/`, `tests/day-2/01-page-objects.spec.ts` |
| 15 | Fixtures: a fresh signed-in user for every test | `support/fixtures.ts` |
| 10 | `storageState`: sign in once in a setup project | `support/auth.setup.ts`, `tests/day-2/02-auth-state.spec.ts` |
| 20 | API testing with `request`; set up by API, check in the UI | `tests/day-2/03-api.spec.ts` |
| 20 | Exercises 1–5 | `npm run day2` |
| 5 | Show one solution and compare | `solutions/day-2/` |

If time is short, give exercises 4 and 5 as homework.

## Remember

- A page object holds locators and actions. Assertions stay in the test.
- A fixture prepares something, hands it to the test with `use()`, and can clean up after it.
- A saved login is shared. Tests that change data must not depend on what other tests leave behind.
- `page.request` shares cookies with the page; the `request` fixture has its own.
- UI mode skips setup projects. If a saved-login test fails there, run `npm test` once, or tick
  `setup` in the project filter and run it.
- UI mode shows one project at first. Tick `exercises` in the filter to see your tasks.
- `playwright/.auth/` holds a session cookie. It is in `.gitignore`; keep it that way.

## Homework

1. Move your Day 1 exercises to the page objects in `pages/`.
2. Add `rename()` to `pages/TasksPage.ts` and write a test that uses it.
3. Write an API test: deleting a task that does not exist returns `404`.
4. Read: [Fixtures](https://playwright.dev/docs/test-fixtures),
   [Authentication](https://playwright.dev/docs/auth) and
   [API testing](https://playwright.dev/docs/api-testing).

## Done when

- `npm run day2` shows everything passing.
- You can say when you would sign in through the UI, through the API, or with a saved state.
