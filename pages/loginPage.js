const CommonUtils = require('../utils/commonUtils');

class LoginPage {
    constructor(page) {
        this.page = page;
        this.utils = new CommonUtils(page);

        // Locators
        this.usernameInput = 'input[name="username"]';
        this.passwordInput = 'input[name="password"]';
        this.loginButton = 'button[type="submit"]';
        this.errorMessage = '.oxd-alert-content-text';
        this.forgotPasswordLink = '.orangehrm-login-forgot-header';
    }

    async login(username, password) {
        await this.utils.fillInput(this.usernameInput, username);
        await this.utils.fillInput(this.passwordInput, password);
        await this.utils.clickElement(this.loginButton);
    }

    async getErrorMessage() {
        await this.utils.waitForElement(this.errorMessage);
        return await this.utils.getText(this.errorMessage);
    }

    async getFieldErrorMessage() {
        // This locator is common for field-level validation errors in OrangeHRM
        const fieldErrorSelector = '.oxd-input-field-error-message';
        await this.utils.waitForElement(fieldErrorSelector);
        return await this.utils.getText(fieldErrorSelector);
    }

    async isForgotPasswordLinkVisible() {
        return await this.utils.isElementVisible(this.forgotPasswordLink);
    }
}

module.exports = LoginPage;
