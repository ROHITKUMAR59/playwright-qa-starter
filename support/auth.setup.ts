import { test as setup, expect } from '@playwright/test';
import { AUTH_FILE, PASSWORD, newEmail } from './users';

// Sign in once through the API and save the cookie for tests that ask for it.
setup('sign in once', async ({ request }) => {
  const response = await request.post('/api/login', {
    data: { email: newEmail(), password: PASSWORD },
  });
  await expect(response).toBeOK();
  await request.storageState({ path: AUTH_FILE });
});
