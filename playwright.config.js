import { defineConfig } from "@playwright/test";

const port = 3000;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: "list",
  use: {
    baseURL: `http://localhost:${port}`,
    browserName: "chromium",
    // Optional: a Chromium that is already installed.
    launchOptions: { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || undefined },
  },
  webServer: {
    command: "npm start",
    env: { PORT: String(port) },
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  },
});
