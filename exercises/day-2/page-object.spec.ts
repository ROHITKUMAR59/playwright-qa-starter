import { test, expect } from '@playwright/test';
import { PASSWORD, newEmail } from '../../support/users';
import { TasksPage } from './pages/TasksPage';

// Do not change this file. Finish exercises/day-2/pages/TasksPage.ts.
test('1. add and rename with your page object', async ({ page }) => {
  await page.request.post('/api/login', { data: { email: newEmail(), password: PASSWORD } });
  await page.goto('/tasks');
  const tasksPage = new TasksPage(page);

  await tasksPage.add('Draft');
  await tasksPage.rename('Draft', 'Final');

  await expect(tasksPage.items).toHaveText([/Final/]);
});
