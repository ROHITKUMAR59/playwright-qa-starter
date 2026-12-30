import { test, expect } from '@playwright/test';
import { PASSWORD, newEmail } from '../../support/users';

test('create, update and delete a task through the API', async ({ request }) => {
  await expect(await request.post('/api/login', { data: { email: newEmail(), password: PASSWORD } })).toBeOK();

  const created = await request.post('/api/tasks', { data: { title: 'API task' } });
  expect(created.status()).toBe(201);
  const task = await created.json();
  expect(task).toMatchObject({ title: 'API task', done: false });

  const updated = await request.patch(`/api/tasks/${task.id}`, { data: { done: true } });
  expect(await updated.json()).toMatchObject({ done: true });

  expect((await request.delete(`/api/tasks/${task.id}`)).status()).toBe(204);
  expect(await (await request.get('/api/tasks')).json()).toEqual([]);
});

test('the API rejects strangers and bad input', async ({ request }) => {
  expect((await request.get('/api/tasks')).status()).toBe(401);

  await request.post('/api/login', { data: { email: newEmail(), password: PASSWORD } });
  const empty = await request.post('/api/tasks', { data: { title: '   ' } });
  expect(empty.status()).toBe(400);
  expect(await empty.json()).toEqual({ error: 'Title must be 1 to 100 characters' });
});

test('set up by API, check in the UI', async ({ page }) => {
  // page.request shares cookies with the page. Setup by API is fast and stable.
  await page.request.post('/api/login', { data: { email: newEmail(), password: PASSWORD } });
  await page.request.post('/api/tasks', { data: { title: 'Created by API' } });

  await page.goto('/tasks');
  await expect(page.getByRole('checkbox', { name: 'Created by API' })).toBeVisible();
});
