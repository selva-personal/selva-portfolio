import { defineConfig, devices } from "@playwright/test";

const port = 3210;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  // More browsers at once starve each other of frames, and clicks time out.
  workers: process.env.CI ? 2 : 5,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "retain-on-failure",
  },
  // Tests run against the production build, not the dev server.
  webServer: {
    command: `npm run build && npx next start -p ${port}`,
    url: `http://localhost:${port}`,
    timeout: 180_000,
    // A folder of its own, so a running dev server keeps working.
    env: { NEXT_DIST_DIR: ".next-test" },
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    {
      name: "desktop-chrome",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    {
      name: "desktop-firefox",
      testIgnore: /widths/,
      use: { ...devices["Desktop Firefox"], viewport: { width: 1366, height: 768 } },
    },
    {
      name: "tablet-safari",
      testIgnore: /widths/,
      use: { ...devices["iPad Mini"] },
    },
    {
      name: "mobile-chrome",
      testIgnore: /widths/,
      use: { ...devices["Pixel 7"] },
    },
    {
      name: "mobile-safari",
      testIgnore: /widths/,
      use: { ...devices["iPhone 14"] },
    },
  ],
});
