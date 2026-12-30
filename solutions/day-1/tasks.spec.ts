import { test, expect, type Page } from '@playwright/test';
import { PASSWORD, newEmail } from '../../support/users';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Email').fill(newEmail());
  await page.getByLabel('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Sign in' }).click();
});

async function addTask(page: Page, title: string) {
  await page.getByLabel('New task').fill(title);
  await page.getByRole('button', { name: 'Add task' }).click();
}

test('4. add a task', async ({ page }) => {
  await addTask(page, 'Learn locators');

  await expect(page.getByRole('checkbox', { name: 'Learn locators' })).toBeVisible();
  await expect(page.getByTestId('tasks-left')).toHaveText('1 task left');
});

test('5. finish only the second task', async ({ page }) => {
  await addTask(page, 'Smoke test');
  await addTask(page, 'Regression test');
  await page.getByRole('checkbox', { name: 'Regression test' }).check();

  await expect(page.getByRole('checkbox', { name: 'Regression test' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Smoke test' })).not.toBeChecked();
});

test('6. delete one of two tasks', async ({ page }) => {
  await addTask(page, 'Keep');
  await addTask(page, 'Remove');
  const items = page.getByRole('list', { name: 'Tasks' }).getByRole('listitem');
  await items.filter({ hasText: 'Remove' }).getByRole('button', { name: 'Delete' }).click();

  await expect(items).toHaveText([/Keep/]);
});
