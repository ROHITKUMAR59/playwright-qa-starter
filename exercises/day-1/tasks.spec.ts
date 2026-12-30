import { test, expect } from '@playwright/test';
import { PASSWORD, newEmail } from '../../support/users';

// Run: npm run day1
// Write the missing steps under each TODO. Do not change the `expect` lines.

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Email').fill(newEmail());
  await page.getByLabel('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Sign in' }).click();
});

test('4. add a task', async ({ page }) => {
  // TODO: add a task called "Learn locators"

  await expect(page.getByRole('checkbox', { name: 'Learn locators' })).toBeVisible();
  await expect(page.getByTestId('tasks-left')).toHaveText('1 task left');
});

test('5. finish only the second task', async ({ page }) => {
  // TODO: add "Smoke test" and "Regression test", then tick "Regression test"

  await expect(page.getByRole('checkbox', { name: 'Regression test' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Smoke test' })).not.toBeChecked();
});

test('6. delete one of two tasks', async ({ page }) => {
  // TODO: add "Keep" and "Remove", then delete "Remove" using its row

  const items = page.getByRole('list', { name: 'Tasks' }).getByRole('listitem');
  await expect(items).toHaveText([/Keep/]);
});
