import { test, expect } from '@playwright/test';
import { PASSWORD, newEmail } from '../../support/users';

// Run: npm run day1
// Write the missing steps under each TODO. Do not change the `expect` lines.

test('1. sign in and see your own email', async ({ page }) => {
  const email = newEmail();
  // TODO: open '/', fill both fields (use PASSWORD) and click "Sign in"

  await expect(page.getByText(`Signed in as ${email}`)).toBeVisible();
});

test('2. an empty form is refused', async ({ page }) => {
  // TODO: open '/' and click "Sign in" without typing anything

  await expect(page.getByRole('alert')).toHaveText('Wrong email or password');
});

test('3. sign out goes back to the sign-in page', async ({ page }) => {
  // TODO: sign in, then click "Sign out"

  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
});
