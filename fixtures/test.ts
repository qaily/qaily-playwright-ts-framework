import { test as base } from '@playwright/test';
import { ActivityPage } from '../pages/activity.page';
import { SignInPage } from '../pages/sign-in.page';
import { TasksPage } from '../pages/tasks.page';
import { TestLog } from './logs';

/** Demo workspace code, shown on the app's sign-in screen. Not a secret. */
export const WORKSPACE_CODE = '2468';

interface Fixtures {
  signInPage: SignInPage;
  tasksPage: TasksPage;
  activityPage: ActivityPage;
  /** Opens the app and signs in as "Alex"; use it when the test isn't about signing in. */
  signedIn: TasksPage;
  testLog: TestLog;
}

export const test = base.extend<Fixtures>({
  testLog: [
    async ({ page, baseURL }, use, testInfo) => {
      const log = new TestLog(page);
      if (baseURL) log.set('LOGIN URL', baseURL);
      await use(log);
      await log.attach(testInfo);
    },
    { auto: true },
  ],
  signInPage: async ({ page, testLog }, use) => use(new SignInPage(page, testLog)),
  tasksPage: async ({ page }, use) => use(new TasksPage(page)),
  activityPage: async ({ page }, use) => use(new ActivityPage(page)),
  signedIn: async ({ signInPage, tasksPage }, use) => {
    await signInPage.open();
    await signInPage.signIn('Alex', WORKSPACE_CODE);
    await signInPage.expectSignedIn('Alex');
    await use(tasksPage);
  },
});

export { expect } from '@playwright/test';
