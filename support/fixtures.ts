import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TasksPage } from '../pages/TasksPage';
import { PASSWORD, newEmail } from './users';

type Fixtures = {
  loginPage: LoginPage;
  /** Tasks page of a brand new user, already signed in. */
  tasksPage: TasksPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  tasksPage: async ({ page }, use) => {
    // page.request shares cookies with the page, so this signs the browser in.
    const response = await page.request.post('/api/login', {
      data: { email: newEmail(), password: PASSWORD },
    });
    await expect(response).toBeOK();
    const tasksPage = new TasksPage(page);
    await tasksPage.goto();
    await use(tasksPage);
  },
});

export { expect };
