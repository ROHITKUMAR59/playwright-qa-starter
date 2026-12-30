# From manual tester to SDET

Work through these in order. Each step ends with something you can show.

| Step | Learn | Show |
|---|---|---|
| 1 | TypeScript basics: types, functions, objects, `async`/`await`, modules | The workshop exercises, solved on your own |
| 2 | Git and pull requests | A repository with small, clear commits |
| 3 | Playwright: locators, fixtures, page objects, saved login | 20 stable tests for one app |
| 4 | HTTP and API testing; a little SQL | API tests including error cases |
| 5 | CI: GitHub Actions, reports, sharding | A green pipeline with a downloadable report |
| 6 | Visual and accessibility checks, flaky-test debugging | A written note on one flaky test you fixed |
| 7 | Docker | Your tests running in a container |
| 8 | Interviews | A 5-minute walk through your own framework |

## Interview questions to practise

1. Why does Playwright need fewer explicit waits than older tools?
2. `getByRole` or a CSS selector: which do you choose, and why?
3. What is a fixture, and how is it different from `beforeEach`?
4. How do you keep parallel tests from affecting each other?
5. A test passes locally and fails in CI. What do you check first?
6. When should a check be an API test and not a UI test?
