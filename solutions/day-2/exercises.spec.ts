import { test as base, expect } from '@playwright/test';
import { AUTH_FILE, PASSWORD, newEmail } from '../../support/users';
import { TasksPage } from './TasksPage';

const test = base.extend<{ seededPage: void }>({
  seededPage: async ({ page }, use) => {
    await page.request.post('/api/login', { data: { email: newEmail(), password: PASSWORD } });
    for (const title of ['Task A', 'Task B']) {
      await page.request.post('/api/tasks', { data: { title } });
    }
    await page.goto('/tasks');
    await use();
  },
});

test('1. add and rename with your page object', async ({ page }) => {
  await page.request.post('/api/login', { data: { email: newEmail(), password: PASSWORD } });
  await page.goto('/tasks');
  const tasksPage = new TasksPage(page);

  await tasksPage.add('Draft');
  await tasksPage.rename('Draft', 'Final');

  await expect(tasksPage.items).toHaveText([/Final/]);
});

test('2. the fixture gives me two tasks', async ({ page, seededPage }) => {
  const items = page.getByRole('list', { name: 'Tasks' }).getByRole('listitem');
  await expect(items).toHaveText([/Task A/, /Task B/]);
});

test.describe('with a saved login', () => {
  test.use({ storageState: AUTH_FILE });

  test('3. a signed-in test without a login screen', async ({ page }) => {
    await page.goto('/tasks');

    await expect(page.getByRole('heading', { name: 'My tasks' })).toBeVisible();
  });
});

test('4. the API refuses a title longer than 100 characters', async ({ request }) => {
  await request.post('/api/login', { data: { email: newEmail(), password: PASSWORD } });
  const response = await request.post('/api/tasks', { data: { title: 'x'.repeat(101) } });

  expect(response.status()).toBe(400);
});

test('5. create by API, finish in the UI', async ({ page }) => {
  await page.request.post('/api/login', { data: { email: newEmail(), password: PASSWORD } });
  await page.request.post('/api/tasks', { data: { title: 'From API' } });
  await page.goto('/tasks');
  await page.getByRole('checkbox', { name: 'From API' }).check();

  await expect(page.getByTestId('tasks-left')).toHaveText('0 tasks left');
  await expect(page.getByRole('checkbox', { name: 'From API' })).toBeChecked();
});
