import { test, expect } from '@playwright/test';

test('a tester can sign in', async ({ page }) => {
  // A tiny page built in the test, so this runs without any website.
  await page.setContent(`
    <label>Email <input type="email"></label>
    <button onclick="document.querySelector('h1').textContent = 'Welcome'">Sign in</button>
    <h1>Sign in to continue</h1>
  `);

  await page.getByLabel('Email').fill('tester@example.com');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByRole('heading')).toHaveText('Welcome');
});
