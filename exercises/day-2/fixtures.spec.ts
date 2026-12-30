import { test as base, expect } from '@playwright/test';
import { PASSWORD, newEmail } from '../../support/users';

// Exercise: make the fixture prepare a user who already has two tasks.
const test = base.extend<{ seededPage: void }>({
  seededPage: async ({ page }, use) => {
    await page.request.post('/api/login', { data: { email: newEmail(), password: PASSWORD } });
    // TODO: create "Task A" and "Task B" with page.request.post('/api/tasks', ...)
    // TODO: open '/tasks'
    await use();
  },
});

test('2. the fixture gives me two tasks', async ({ page, seededPage }) => {
  const items = page.getByRole('list', { name: 'Tasks' }).getByRole('listitem');
  await expect(items).toHaveText([/Task A/, /Task B/]);
});
