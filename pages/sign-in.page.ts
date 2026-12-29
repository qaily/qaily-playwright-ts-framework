import { expect, test, type Locator, type Page } from '@playwright/test';
import type { TestLog } from '../fixtures/logs';
import { step } from './step';

export class SignInPage {
  readonly name: Locator;
  readonly code: Locator;
  readonly submit: Locator;
  readonly error: Locator;
  readonly greeting: Locator;
  readonly signOutButton: Locator;

  constructor(
    private readonly page: Page,
    private readonly log: TestLog,
  ) {
    this.name = page.getByLabel('Your name');
    this.code = page.getByLabel('Workspace code');
    this.submit = page.getByRole('button', { name: 'Sign in' }).describe('Sign in button');
    this.error = page.getByRole('alert').describe('Sign-in error message');
    this.greeting = page.locator('#greeting').describe('Greeting in the header');
    this.signOutButton = page.getByRole('button', { name: 'Sign out' }).describe('Sign out button');
  }

  async open(query = ''): Promise<void> {
    await step('Authentication', 'Open app', 'Open the app', async () => {
      await this.page.goto(`/${query}`);
      await expect(this.page.getByRole('heading', { name: 'Sign in' }), 'The sign-in screen should open').toBeVisible();
    });
  }

  async signIn(name: string, code: string): Promise<void> {
    await step('Authentication', 'Sign in', `Sign in as ${name}`, async () => {
      if (name) this.log.set('USER', `${name} (workspace code ${code})`);
      await this.name.fill(name);
      await this.code.fill(code);
      await this.submit.click();
    });
  }

  async expectSignedIn(name: string): Promise<void> {
    await test.step(`Check ${name} is signed in`, async () => {
      await expect(this.greeting, `The header should greet ${name} after signing in`).toHaveText(`Hello, ${name}`);
    });
  }

  async expectError(message: string): Promise<void> {
    await step('Authentication', 'Validation', `See error "${message}"`, async () => {
      await expect(this.error, `Sign-in should be rejected with "${message}"`).toHaveText(message);
    });
  }

  async signOut(): Promise<void> {
    await step('Authentication', 'Sign out', 'Sign out', async () => {
      const response = this.page.waitForResponse('**/api/sign-out', { timeout: 5_000 });
      await this.signOutButton.click();
      expect((await response).status(), 'Sign out request (POST /api/sign-out) should succeed').toBe(204);
      await expect(this.submit, 'The sign-in screen should be back after signing out').toBeVisible();
    });
  }
}
