const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');
const config = require('../config/env.config');
const loginData = require('../test-data/loginData.json');

test.describe('OrangeHRM Login Tests', () => {
    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await page.goto(config.baseUrl);
    });

    test('should login successfully with valid credentials', async ({ page }) => {
        await loginPage.login(config.credentials.admin.username, config.credentials.admin.password);

        // Verify successful login by checking for an element on the dashboard
        // Assuming dashboard has a specific element, usually a header or user dropdown
        // For OrangeHRM, the dashboard usually has a header title or user image
        await expect(page).toHaveURL(/dashboard/);
        await expect(page.locator('.oxd-topbar-header-breadcrumb')).toBeVisible();
    });

    // Parameterized test for negative scenarios
    for (const scenario of loginData.negativeScenarios) {
        test(`should show error for ${scenario.description}`, async () => {
            await loginPage.login(scenario.username, scenario.password);

            if (scenario.errorType === 'global') {
                const errorMessage = await loginPage.getErrorMessage();
                expect(errorMessage).toBe(scenario.expectedError);
            } else if (scenario.errorType === 'field') {
                const errorMessage = await loginPage.getFieldErrorMessage();
                expect(errorMessage).toBe(scenario.expectedError);
            }
        });
    }

    test('should display forgot password link', async () => {
        const isVisible = await loginPage.isForgotPasswordLinkVisible();
        expect(isVisible).toBeTruthy();
    });
});
