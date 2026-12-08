const discoveryArgs = ['test', '--config=playwright.config.ts', '--list', '--reporter=list'];
const actualArgs = process.argv.slice(2);
const projectDir = __dirname.replaceAll('\\', '/');
const launcher = process.argv[1]?.replaceAll('\\', '/');
const hasStartupOverride = Object.keys(process.env).some((name) =>
  /^(?:PW|PLAYWRIGHT_|NODE_|BABEL_|TS_NODE_|DEBUG(?:_|$))/i.test(name),
);

if (
  launcher !== projectDir + '/node_modules/@playwright/test/cli.js' ||
  process.cwd().replaceAll('\\', '/') !== projectDir ||
  process.execArgv.length !== 0 ||
  hasStartupOverride ||
  actualArgs.length !== discoveryArgs.length ||
  discoveryArgs.some((arg, index) => arg !== actualArgs[index])
) {
  require('node:fs').writeSync(2, '[R03:ADMISSION_REFUSED]\n');
  process.exit(1);
}

const { defineConfig, devices } = require('@playwright/test') as typeof import('@playwright/test');

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: true,
  retries: 0,
  workers: 1,
  timeout: 90_000,
  reporter: 'list',
  captureGitInfo: { commit: false, diff: false },

  expect: {
    timeout: 20_000,
  },

  use: {
    trace: 'off',
    screenshot: 'off',
    video: 'off',
    actionTimeout: 30_000,
    navigationTimeout: 60_000,
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
