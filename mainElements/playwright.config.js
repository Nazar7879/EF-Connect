const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  use: {
    // Run tests in headless mode (browser not visible)
    // Alternatives: true (headless) or false (visible)
    headless: false,            

    // Slow down actions for better visibility
    // You can set 0 (no delay) or higher values (e.g., 1000 ms) to slow down
    slowMo: 500,                

    // Set browser viewport size
    // Example: { width: 1920, height: 1080 } for full HD
    viewport: { width: 1280, height: 720 }, 

    // Retain trace files only on test failure
    // Alternatives: 'off' (disable), 'on' (always), 'retain-on-failure' (default recommended)
    trace: 'retain-on-failure', 

    // Optional: record video for each test
    // video: 'retain-on-failure', 

    // Optional: screenshot settings
    // screenshot: 'only-on-failure', // take screenshot only when test fails
  },
});
