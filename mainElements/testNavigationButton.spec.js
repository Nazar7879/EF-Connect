const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const LoginGoogle = require('./loginIn');
const SideElements = require('./sideElements');

const screenshotsDir = path.join(__dirname, 'test_screenshots');

if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir);
}

test.describe('Side Elements navigation tests', () => {
  let sidebar;

  test.beforeEach(async ({ page }) => {
    const login = new LoginGoogle(page);
    await login.run();
    sidebar = new SideElements(page);
  });

 // Take a screenshot after a 1-second delay to ensure all elements are fully loaded
  test.afterEach(async ({ page }, testInfo) => {
    await page.waitForTimeout(1000);
    const fileName = `${testInfo.title.replace(/\s+/g, '_')}.png`;
    await page.screenshot({
      path: path.join(screenshotsDir, fileName),
      fullPage: true,
    });
    console.log(`📸 Screenshot saved: ${fileName}`);
  });

//Verify that the Availability element is visible and clickable 
  test.skip('Availability navigation test', async ({ page }) => {
    await sidebar.availability();
    await expect(sidebar.availabilityLocator ).toBeVisible();
    await expect(sidebar.availabilityLocator ).toBeEnabled();
    console.log('✅ Availability test passed');
  });

// Verify that the Meetings element is visible and clickable 
test.skip('Meetings navigation test', async ({ page }) => {
  await sidebar.meetings();
  await expect(sidebar.meetingsLocators).toBeVisible();
  await expect(sidebar.meetingsLocators).toBeEnabled();
});

// Verify that the Profile element is visible and clickable 
test.skip('Profile navigation test', async ({ page }) => {
    await sidebar.profile();
    await expect(sidebar.profileLocator).toBeVisible();
    await expect(sidebar.profileLocator).toBeEnabled();
    console.log('✅ Profile test passed');
  });

// Verify that the Dashboard element is visible and clickable 
test.skip('Dashboard navigation test', async ({ page }) => {
  await sidebar.dashboard();
  await expect(sidebar.dashboardLocator).toBeVisible();
   await expect(sidebar.dashboardLocator).toBeEnabled();
  console.log('✅ Dashboard test passed');
});

// Verify that the myMentees element is visible and clickable 
test('myMentees element', async ({ page }) => {
    await sidebar.myMentees();
    await expect(sidebar.myMenteesLocator).toBeVisible();
    await expect(sidebar.myMenteesLocator).toBeEnabled();
    console.log('✅ myMentees test passed');
  });

// Verify that the logout element is visible 
  test('logout element',async({page})=>{
    await sidebar.logOut();
    await expect(sidebar.logOutElement).toBeVisible();
  })
});
