import type { Locator, Page } from '@playwright/test';

export class TasksPage {
  readonly items: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByRole('list', { name: 'Tasks' }).getByRole('listitem');
  }

  async add(title: string): Promise<void> {
    await this.page.getByLabel('New task').fill(title);
    await this.page.getByRole('button', { name: 'Add task' }).click();
  }

  async rename(from: string, to: string): Promise<void> {
    await this.items.filter({ hasText: from }).getByRole('button', { name: 'Edit' }).click();
    await this.page.getByLabel('Task title').fill(to);
    await this.page.getByRole('button', { name: 'Save' }).click();
  }
}
