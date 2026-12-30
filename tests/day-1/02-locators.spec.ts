import { test, expect } from '@playwright/test';
import { PASSWORD, newEmail } from '../../support/users';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('a tester can sign in to the practice app', async ({ page }) => {
  const email = newEmail();

  // Prefer what the user sees: label, role and name.
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Sign in' }).click();

  // These assertions wait and retry until they pass or time out.
  await expect(page).toHaveURL('/tasks');
  await expect(page.getByRole('heading', { name: 'My tasks' })).toBeVisible();
  await expect(page.getByText(`Signed in as ${email}`)).toBeVisible();
});

test('a wrong password shows an error', async ({ page }) => {
  await page.getByLabel('Email').fill(newEmail());
  await page.getByLabel('Password').fill('not-the-password');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByRole('alert')).toHaveText('Wrong email or password');
  await expect(page).toHaveURL('/');
});
