import { test, expect } from '@playwright/test';
import { PASSWORD, newEmail } from '../../support/users';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Email').fill(newEmail());
  await page.getByLabel('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Sign in' }).click();
});

test('add two tasks and finish one', async ({ page }) => {
  const newTask = page.getByLabel('New task');
  const add = page.getByRole('button', { name: 'Add task' });
  const items = page.getByRole('list', { name: 'Tasks' }).getByRole('listitem');

  // click() waits by itself until the button is enabled. No sleep needed.
  await newTask.fill('Write test plan');
  await add.click();
  await newTask.fill('Report bug');
  await add.click();
  await expect(items).toHaveText([/Write test plan/, /Report bug/]);

  await page.getByRole('checkbox', { name: 'Report bug' }).check();
  // getByTestId is for elements that have no good role or label.
  await expect(page.getByTestId('tasks-left')).toHaveText('1 task left');
});

test('edit and delete the right row', async ({ page }) => {
  for (const title of ['Old name', 'Keep me']) {
    await page.getByLabel('New task').fill(title);
    await page.getByRole('button', { name: 'Add task' }).click();
  }
  const items = page.getByRole('list', { name: 'Tasks' }).getByRole('listitem');

  // There are two "Edit" buttons. Narrow to one row first, or Playwright
  // stops with a "strict mode violation".
  await items.filter({ hasText: 'Old name' }).getByRole('button', { name: 'Edit' }).click();
  await page.getByLabel('Task title').fill('New name');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(items).toHaveText([/New name/, /Keep me/]);

  await items.filter({ hasText: 'New name' }).getByRole('button', { name: 'Delete' }).click();
  await expect(items).toHaveText([/Keep me/]);
});
