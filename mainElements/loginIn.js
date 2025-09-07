require('dotenv').config();

class LoginGoogle {
  constructor(page) {
    this.page = page;
    this.webUrl = process.env.WebURL; //use project URL
    this.emailData = process.env.EMAIL;       // use personal email
    this.passwordData = process.env.PASSWORD; // use personal password
  }

  locators() {
    this.loginWithGoogle = this.page.getByRole('button', { name: 'LogIn with Google' });
    this.setEmail = this.page.getByLabel("Email or phone");
    this.nextButton = this.page.getByRole('button', { name: "Next" });
    this.setPassword = this.page.getByLabel("Enter your password");
  }

  async openPage() {
    await this.page.goto(this.webUrl);
  }

  async loginIn() {
    try {
      await this.loginWithGoogle.click();
      await this.setEmail.fill(this.emailData);
      await this.nextButton.click();
      await this.setPassword.fill(this.passwordData);
      await this.nextButton.click();
    } catch (error) {
      console.error("❌ Problem with Login Google:", error.message);
      throw new Error("Problem with Login Google: " + error.message);
    }
  }

  async run() {
    await this.openPage();
    this.locators();
    await this.loginIn();
  }
}

module.exports = LoginGoogle;
