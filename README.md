# Playwright QA Starter

The free 3-day Playwright + TypeScript workshop of **Playwright QA Lab**, with a practice app,
live demos, exercises and solutions. Everything runs on your laptop; no test website is needed.

## Get your own copy

Click **Use this template → Create a new repository** at the top of this page, then clone
*your* repository. You need your own copy to run GitHub Actions on Day 3.

## Before the first session

Install [Node.js 24 LTS](https://nodejs.org) (22 also works), [Git](https://git-scm.com)
and [VS Code](https://code.visualstudio.com) with the *Playwright Test for VSCode* extension.
Then run these in your copy:

```bash
npm install
npx playwright install chromium
npm run check
npm test
```

`npm run check` should end with "You are ready for Day 1" and `npm test` should pass.
If something fails, see [docs/setup.md](docs/setup.md).

## The three days

| Day | Topic | Lesson | Your tasks |
|---|---|---|---|
| 1 | Setup, TypeScript basics, locators, assertions, trace viewer | [days/day-1](days/day-1/README.md) | `npm run day1` |
| 2 | Page objects, fixtures, saved login, API tests | [days/day-2](days/day-2/README.md) | `npm run day2` |
| 3 | Parallel runs, flaky tests, reports, GitHub Actions | [days/day-3](days/day-3/README.md) | `npm run day3` |

After the workshop: [docs/roadmap.md](docs/roadmap.md).

**Exercises fail until you finish them. That is expected.** Try first, then look in `solutions/`.

## Commands

| Command | What it does |
|---|---|
| `npm test` | Run the demos and solutions |
| `npm run ui` | Run tests in UI mode (best for learning) |
| `npm run day1` | Run your Day 1 exercises (also `day2`, `day3`) |
| `npm run report` | Open the last HTML report |
| `npm run app` | Start only the practice app at http://127.0.0.1:4320 |
| `npm run typecheck` | Check TypeScript types |

Practice app login: any email address, password `Test@1234`.

## Folders

| Folder | Contents |
|---|---|
| `app/` | The practice app (you test it, you do not edit it) |
| `tests/` | Demos shown in class |
| `exercises/` | Your tasks |
| `solutions/` | One way to solve each task |
| `pages/`, `support/` | Page objects, fixtures and the login setup |
