import type { Locator, Page } from '@playwright/test';

export class TasksPage {
  readonly items: Locator;
  readonly left: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByRole('list', { name: 'Tasks' }).getByRole('listitem');
    this.left = page.getByTestId('tasks-left');
  }

  async goto() {
    await this.page.goto('/tasks');
  }

  item(title: string): Locator {
    return this.items.filter({ hasText: title });
  }

  async add(title: string) {
    await this.page.getByLabel('New task').fill(title);
    await this.page.getByRole('button', { name: 'Add task' }).click();
  }

  async complete(title: string) {
    await this.page.getByRole('checkbox', { name: title }).check();
  }

  async remove(title: string) {
    await this.item(title).getByRole('button', { name: 'Delete' }).click();
  }
}
