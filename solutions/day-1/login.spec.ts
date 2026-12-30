import { test, expect, type Page } from '@playwright/test';
import { PASSWORD, newEmail } from '../../support/users';

async function signIn(page: Page, email: string) {
  await page.goto('/');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Sign in' }).click();
}

test('1. sign in and see your own email', async ({ page }) => {
  const email = newEmail();
  await signIn(page, email);

  await expect(page.getByText(`Signed in as ${email}`)).toBeVisible();
});

test('2. an empty form is refused', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByRole('alert')).toHaveText('Wrong email or password');
});

test('3. sign out goes back to the sign-in page', async ({ page }) => {
  await signIn(page, newEmail());
  await page.getByRole('button', { name: 'Sign out' }).click();

  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
});
