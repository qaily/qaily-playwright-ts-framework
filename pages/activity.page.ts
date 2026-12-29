import { expect, test, type Locator, type Page } from '@playwright/test';
import { step } from './step';

export class ActivityPage {
  readonly loadButton: Locator;
  readonly list: Locator;

  constructor(page: Page) {
    this.loadButton = page.getByRole('button', { name: 'Load activity' }).describe('Load activity button');
    this.list = page.getByRole('list', { name: 'Activity list' }).describe('Activity list');
  }

  /** Waits at most `timeout` ms for the activity list, so a slow load fails the step. */
  async load(timeout = 5_000): Promise<void> {
    await step('Activity', 'Load', 'Load activity', async () => {
      await this.loadButton.click();
      await expect(this.list, `The activity list should load within ${timeout / 1000} s`).toBeVisible({ timeout });
    });
  }

  async expectEntry(text: string): Promise<void> {
    await test.step(`Check the activity shows ${text}`, async () => {
      const entry = this.list.getByRole('listitem').filter({ hasText: text }).describe(`Activity entry ${text}`);
      await expect(entry, `The activity should have one entry: ${text}`).toHaveCount(1);
    });
  }
}
