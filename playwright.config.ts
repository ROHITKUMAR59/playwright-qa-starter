import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.PORT ?? 4320);
const baseURL = `http://127.0.0.1:${PORT}`;
const chrome = { ...devices['Desktop Chrome'] };

export default defineConfig({
  testDir: '.',
  fullyParallel: true,
  // Fails the CI run if someone commits `test.only` by mistake.
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [[process.env.CI ? 'github' : 'list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    // The first project is the one UI mode selects, so demos come first.
    { name: 'demos', testDir: './tests', use: chrome, dependencies: ['setup'] },
    { name: 'solutions', testDir: './solutions', use: chrome, dependencies: ['setup'] },
    // Your tasks. They fail until you finish them.
    { name: 'exercises', testDir: './exercises', use: chrome, dependencies: ['setup'] },
    // Logs in once and saves the cookie. Used from Day 2.
    { name: 'setup', testMatch: 'support/auth.setup.ts' },
  ],
  // Playwright starts the practice app for you and stops it afterwards.
  webServer: {
    command: 'node app/server.mjs',
    url: baseURL,
    env: { PORT: String(PORT) },
    reuseExistingServer: !process.env.CI,
  },
});
