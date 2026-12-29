import { expect, test, type Locator, type Page } from '@playwright/test';
import { step } from './step';

export type TaskFilter = 'All' | 'Active' | 'Done';

export class TasksPage {
  readonly newTask: Locator;
  readonly list: Locator;
  readonly counter: Locator;
  readonly empty: Locator;

  constructor(private readonly page: Page) {
    this.newTask = page.getByLabel('New task').describe('New task field');
    this.list = page.getByRole('list', { name: 'Task list' });
    this.counter = page.locator('#counter').describe('Task counter');
    this.empty = page.getByText('No tasks yet').describe('Empty list message');
  }

  task(title: string): Locator {
    return this.list.getByRole('listitem').filter({ hasText: title }).describe(`Task "${title}"`);
  }

  async add(...titles: string[]): Promise<void> {
    for (const title of titles) {
      await step('Tasks', 'Create', `Add task "${title}"`, async () => {
        await this.newTask.fill(title);
        await this.newTask.press('Enter');
        await expect(this.task(title), `Task "${title}" should appear in the list`).toBeVisible();
      });
    }
  }

  async submitEmpty(): Promise<void> {
    await test.step('Press Enter in the empty task field', async () => {
      await this.newTask.press('Enter');
    });
  }

  async complete(title: string): Promise<void> {
    await step('Tasks', 'Complete', `Complete task "${title}"`, async () => {
      const checkbox = this.page.getByRole('checkbox', { name: `Complete ${title}` }).describe(`Checkbox of "${title}"`);
      await checkbox.check();
      await expect(this.task(title), `Task "${title}" should be marked as done`).toHaveClass(/done/);
    });
  }

  async remove(title: string): Promise<void> {
    await step('Tasks', 'Delete', `Delete task "${title}"`, async () => {
      const button = this.page.getByRole('button', { name: `Delete ${title}` }).describe(`Delete button of "${title}"`);
      await expect(button, `Task "${title}" should have a Delete button`).toBeVisible();
      await button.click();
      await expect(this.task(title), `Task "${title}" should be gone after deleting it`).toHaveCount(0);
    });
  }

  async filter(by: TaskFilter): Promise<void> {
    await step('Filters', by, `Show ${by.toLowerCase()} tasks`, async () => {
      const button = this.page.getByRole('group', { name: 'Filter tasks' }).getByRole('button', { name: by });
      await button.click();
      await expect(button, `The "${by}" filter should be selected`).toHaveAttribute('aria-pressed', 'true');
    });
  }

  async expectTasks(titles: string[]): Promise<void> {
    const expected = titles.map((title) => `"${title}"`).join(', ');
    await test.step(`Check the list shows ${expected}`, async () => {
      const shown = this.list.getByRole('listitem').locator('.title').describe('Task titles in the list');
      await expect(shown, `The task list should show only ${expected}`).toHaveText(titles);
    });
  }

  async expectEmpty(): Promise<void> {
    await test.step('Check the list is empty', async () => {
      await expect(this.empty, 'A new user should see an empty task list').toBeVisible();
    });
  }

  async expectCounter(text: string): Promise<void> {
    await step('Tasks', 'Counter', `Counter shows "${text}"`, async () => {
      await expect(this.counter, `The task counter should read "${text}"`).toHaveText(text);
    });
  }
}
