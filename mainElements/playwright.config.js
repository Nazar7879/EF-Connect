// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  use: {
    headless: false,   
    slowMo: 500,        
    viewport: { width: 1280, height: 720 },
    trace: 'retain-on-failure', 
  },
});
