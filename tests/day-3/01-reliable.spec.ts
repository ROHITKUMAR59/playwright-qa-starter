import { test, expect } from '../../support/fixtures';

// A tag lets you run a subset: npx playwright test --grep @smoke
test('steps make the report easy to read', { tag: '@smoke' }, async ({ tasksPage }) => {
  await test.step('add two tasks', async () => {
    await tasksPage.add('Check the report');
    await tasksPage.add('Open the trace');
  });

  await test.step('both are listed', async () => {
    // toHaveCount retries. `expect(await items.count()).toBe(2)` does not.
    await expect(tasksPage.items).toHaveCount(2);
  });
});

test('each parallel test has its own user', async ({ tasksPage }, testInfo) => {
  await tasksPage.add(`Worker ${testInfo.parallelIndex}`);
  await expect(tasksPage.items).toHaveCount(1);
});

test('wait for a network response, never for a fixed time', async ({ page, tasksPage }) => {
  // Start waiting before the click, so a fast response cannot be missed.
  const saved = page.waitForResponse(
    (r) => r.url().endsWith('/api/tasks') && r.request().method() === 'POST',
  );
  await tasksPage.add('No sleep');

  expect((await saved).status()).toBe(201);
});
