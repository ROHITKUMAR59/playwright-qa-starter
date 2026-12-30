import { randomUUID } from 'node:crypto';
import { test, expect } from '@playwright/test';
import { TasksPage } from '../../pages/TasksPage';
import { AUTH_FILE } from '../../support/users';

// Every test here starts signed in: the cookie comes from support/auth.setup.ts.
test.use({ storageState: AUTH_FILE });

test('opens the task list without a login screen', async ({ page }) => {
  await page.goto('/tasks');
  await expect(page.getByRole('heading', { name: 'My tasks' })).toBeVisible();
});

test('works safely with a shared account', async ({ page }) => {
  // Other tests may use this account at the same time, so use a unique title
  // and check only our own row, never the total count.
  const title = `Shared account ${randomUUID()}`;
  const tasksPage = new TasksPage(page);
  await tasksPage.goto();
  await tasksPage.add(title);
  await expect(tasksPage.item(title)).toBeVisible();

  await tasksPage.remove(title);
  await expect(tasksPage.item(title)).toHaveCount(0);
});
