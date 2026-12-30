import type { Locator, Page } from '@playwright/test';

// Exercise: finish this page object. page-object.spec.ts uses it.
export class TasksPage {
  readonly items: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByRole('list', { name: 'Tasks' }).getByRole('listitem');
  }

  async add(title: string): Promise<void> {
    // TODO: fill "New task" and click "Add task"
    throw new Error('TODO: write add()');
  }

  async rename(from: string, to: string): Promise<void> {
    // TODO: click "Edit" on the row, fill "Task title", click "Save"
    throw new Error('TODO: write rename()');
  }
}
