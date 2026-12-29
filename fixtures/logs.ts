import { writeFile } from 'node:fs/promises';
import type { Page, Response, TestInfo } from '@playwright/test';

/**
 * Records what a bug report needs, as the attachments qa-agent reads when it writes one: `logs` holds "KEY: value"
 * lines (login URL, user) and `network-log-filtered` holds the failed API calls, one JSON record per line.
 */
export class TestLog {
  private readonly values = new Map<string, string>();
  private readonly apiErrors: Promise<string>[] = [];

  constructor(page: Page) {
    page.on('response', (response) => {
      if (response.status() >= 400 && new URL(response.url()).pathname.startsWith('/api/')) {
        this.apiErrors.push(toRecord(response));
      }
    });
  }

  set(key: 'LOGIN URL' | 'USER', value: string): void {
    this.values.set(key, value);
  }

  async attach(testInfo: TestInfo): Promise<void> {
    const lines = [...this.values].map(([key, value]) => `${key}: ${value}`);
    await attachFile(testInfo, 'logs', 'debug.log', lines.join('\n'));
    if (this.apiErrors.length) {
      const records = await Promise.all(this.apiErrors);
      await attachFile(testInfo, 'network-log-filtered', 'network-log.jsonl', records.join('\n'));
    }
  }
}

async function toRecord(response: Response): Promise<string> {
  return JSON.stringify({
    method: response.request().method(),
    request: { url: response.url() },
    response: { status: response.status(), headers: response.headers(), body: await response.text().catch(() => '') },
  });
}

async function attachFile(testInfo: TestInfo, name: string, file: string, content: string): Promise<void> {
  const path = testInfo.outputPath(file);
  await writeFile(path, content);
  await testInfo.attach(name, { path, contentType: 'text/plain' });
}
