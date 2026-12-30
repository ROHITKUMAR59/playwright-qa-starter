import { test, expect } from '@playwright/test';
import { PASSWORD } from '../../support/users';
import { TasksPage } from '../../pages/TasksPage';

// Exercise: these tests pass alone but not together. Find out why and fix it.
const EMAIL = 'shared@example.test';

test.beforeEach(async ({ page }) => {
  await page.request.post('/api/login', { data: { email: EMAIL, password: PASSWORD } });
  await page.goto('/tasks');
});

for (const title of ['2. first test adds one task', '3. second test adds one task']) {
  test(title, async ({ page }) => {
    const tasksPage = new TasksPage(page);
    await tasksPage.add(title);
    await expect(tasksPage.item(title)).toBeVisible();

    // Reload to see what the server really holds.
    await page.reload();
    await expect(tasksPage.items).toHaveCount(1);
  });
}
