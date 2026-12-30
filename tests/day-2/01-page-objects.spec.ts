// The same flows as Day 1, now with page objects (pages/) and fixtures (support/).
import { test, expect } from '../../support/fixtures';
import { PASSWORD, newEmail } from '../../support/users';

test('sign in with a page object', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.signIn(newEmail(), PASSWORD);

  await expect(page).toHaveURL('/tasks');
});

test('complete and remove tasks', async ({ tasksPage }) => {
  // The `tasksPage` fixture already signed in a brand new user.
  await tasksPage.add('Write test plan');
  await tasksPage.add('Report bug');
  await tasksPage.complete('Report bug');
  await expect(tasksPage.left).toHaveText('1 task left');

  await tasksPage.remove('Report bug');
  await expect(tasksPage.items).toHaveText([/Write test plan/]);
});
