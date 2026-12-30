import { defineConfig, devices } from '@playwright/test';

// qa or stg. Both run against the local demo app, whose server gets the value too and can behave differently.
const environment = process.env.TEST_ENV || 'qa';
// Each environment has its own address, so QA Hub can tell from the address which one a tester has open.
const port = environment === 'stg' ? 3101 : 3100;

// Set only by the healer: PW_HEAL_VIDEO=1 records an annotated video of the rerun, 'debug' a plain one.
const size = { width: 1280, height: 720 };
const healVideo =
  process.env.PW_HEAL_VIDEO === '1'
    ? {
        mode: 'on' as const,
        size,
        show: { actions: { position: 'top-left' as const }, test: { position: 'top-right' as const } },
      }
    : process.env.PW_HEAL_VIDEO === 'debug'
      ? { mode: 'on' as const, size }
      : undefined;

export default defineConfig({
  testDir: './tests',
  expect: {
    timeout: Number(process.env.PW_EXPECT_TIMEOUT) || 5_000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    // Writes each run to reports/data/<run id>/ (JSONL + attachments). `npm run report` turns them into the Qaily report.
    [
      '@qaily/playwright-html-reporter',
      {
        outputDir: 'reports/data',
        // Shown on each run in the report; lanes in the report's settings can match them.
        environment,
        category: 'ui:taskboard',
      },
    ],
  ],
  // Commit, branch and CI link for the report's run list.
  captureGitInfo: { commit: true },
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    // A screenshot and a trace for every test, so the report always has images and traces to show.
    screenshot: 'on',
    trace: 'on',
    // A missing element fails with the action's own error, not a bare test timeout.
    actionTimeout: Number(process.env.PW_ACTION_TIMEOUT) || 10_000,
    ...(healVideo && { video: healVideo }),
  },
  webServer: {
    command: 'node scripts/serve-demo-app.mjs',
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.CI,
    env: { PORT: String(port), TEST_ENV: environment },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
