import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
});

test('Verify Login Page Title', async () => {
    const title = await loginPage.getLoginPageTitle();
    expect(title).toBe('Account Login');
});

test('Verify Invalid Login', async () => {
    await loginPage.login('wrong@test.com', 'wrongpassword');

    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
});

  // Test Case 2: Verify Forgot Password Link Visibility
    test('Verify Forgot Password Link Visibility', async () => {
        expect(await loginPage.isForgotPasswordLinkVisible()).toBeTruthy();
    });

    // Test Case 5: Verify Error Message Text
    test('Verify Error Message Text', async () => {
        await loginPage.login('wrong@test.com', 'wrongpassword');

        const error = await loginPage.getErrorMessage();

        expect(error).toContain('Warning');
 });

          // Test Case 6: Verify Empty Login
    test('Verify Empty Login', async () => {
        await loginPage.login('', '');
        expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    });

    

test('Verify Login With Valid Credentials', async ({ page }) => {

    await loginPage.login(' process.env.OPENCART_EMAIL!', 'process.env.OPENCART_PASSWORD!');

    await expect(page).toHaveURL(/route=account\/account/);

});


