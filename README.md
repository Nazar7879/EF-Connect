# Playwright Sidebar Navigation Tests

Automated tests for verifying visibility and functionality of sidebar elements in a web application using **Playwright**.

---

## Technologies Used

- JavaScript – test scripting language  
- Playwright – browser automation framework  
- Playwright Test Runner – built-in test runner for writing, running, and reporting tests  
- Node.js – runtime environment  
- fs & path modules – for managing screenshots and directories  

---

## Setup

1. Clone the repository:  
   `git clone <your-repo-url>`  
   `cd <your-repo-folder>`  

2. Install dependencies:  
   `npm install`  

3. Ensure Node.js is installed (v16 or higher recommended).  

4. If using Google login automation, add valid credentials in `loginIn.js`.  

---

## Running Tests

- Run all tests:  
  `npx playwright test`  

- Run a specific test:  
  `npx playwright test --grep "myMentees element"`  

- Open the Playwright report:  
  `npx playwright show-report`  

---

## Project Structure

- `loginIn.js` – automates Google login  
- `sideElements.js` – methods for interacting with sidebar elements  
- `sidebar.test.js` – main test file containing all navigation tests  
- `test_screenshots/` – stores screenshots captured after each test  
  - **Note:** This folder is created automatically when tests start if it doesn’t exist.

---

## Notes
- Screenshots are taken after a 1-second delay to ensure full page load.  
- Ensure valid credentials are set in `loginIn.js`.  

---

## Author

**NAZAR Lesiuk**


