import { test, expect } from '../../support/fixtures';

// Exercise: this test is broken on purpose. Run it, open the trace in the
// report, find out why it fails, then fix it. No waitForTimeout allowed.
test('1. the saved tasks are shown after a reload', async ({ page, tasksPage }) => {
  await tasksPage.add('One');
  await tasksPage.add('Two');
  await expect(tasksPage.items).toHaveCount(2);

  await page.reload();

  expect(await tasksPage.items.count()).toBe(2);
});
