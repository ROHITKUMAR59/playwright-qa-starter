import { test, expect } from '@playwright/test';
import { AUTH_FILE, PASSWORD, newEmail } from '../../support/users';

test('3. a signed-in test without a login screen', async ({ page }) => {
  // TODO: this test must start signed in. Add test.use(...) in a
  // test.describe block around it, using AUTH_FILE.
  await page.goto('/tasks');

  await expect(page.getByRole('heading', { name: 'My tasks' })).toBeVisible();
});

test('4. the API refuses a title longer than 100 characters', async ({ request }) => {
  let status = 0;
  // TODO: sign in with request.post('/api/login', ...), post a 101 character
  // title to '/api/tasks' and save response.status() in `status`

  expect(status).toBe(400);
});

test('5. create by API, finish in the UI', async ({ page }) => {
  // TODO: sign in with page.request, create the task "From API", open '/tasks'
  // and tick it

  await expect(page.getByTestId('tasks-left')).toHaveText('0 tasks left');
  await expect(page.getByRole('checkbox', { name: 'From API' })).toBeChecked();
});
