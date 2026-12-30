import { test, expect } from '../../support/fixtures';

test('1. the saved tasks are shown after a reload', async ({ page, tasksPage }) => {
  await tasksPage.add('One');
  await tasksPage.add('Two');
  await expect(tasksPage.items).toHaveCount(2);

  await page.reload();

  // Why it failed: count() reads once, before the list has loaded again.
  await expect(tasksPage.items).toHaveCount(2);
});

// Why they failed: one account was shared, so each test saw the other's task.
// The fix is one user per test, which the `tasksPage` fixture already does.
for (const title of ['2. first test adds one task', '3. second test adds one task']) {
  test(title, async ({ page, tasksPage }) => {
    await tasksPage.add(title);
    await expect(tasksPage.item(title)).toBeVisible();

    // Reload to see what the server really holds.
    await page.reload();
    await expect(tasksPage.items).toHaveCount(1);
  });
}
