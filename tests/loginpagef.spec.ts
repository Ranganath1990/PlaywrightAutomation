import { test, expect } from '../src/fixtures/pagefixtures';

test.beforeEach(async ({ loginpage }) => {
    await loginpage.navigateToLoginPage();
});

// Test Case 1: Verify Login Page Title
test('Verify Login Page Title', async ({ loginpage }) => {
    const title = await loginpage.getLoginPageTitle();

    expect(title).toBe('Account Login');
});

// Test Case 2: Verify Invalid Login
test('Verify Invalid Login', async ({ loginpage }) => {
    await loginpage.login('wrong@test.com', 'wrongpassword');

    expect(await loginpage.isErrorMessageVisible()).toBeTruthy();
});

// Test Case 3: Verify Forgot Password Link Visibility
test('Verify Forgot Password Link Visibility', async ({ loginpage }) => {
    expect(await loginpage.isForgotPasswordLinkVisible()).toBeTruthy();
});

// Test Case 4: Verify Error Message Text
test('Verify Error Message Text', async ({ loginpage }) => {
    await loginpage.login('wrong@test.com', 'wrongpassword');

    const error = await loginpage.getErrorMessage();

    expect(error).toContain('Warning');
});

// Test Case 5: Verify Empty Login
test('Verify Empty Login', async ({ loginpage }) => {
    await loginpage.login('', '');

    expect(await loginpage.isErrorMessageVisible()).toBeTruthy();
});

// Test Case 6: Verify Login With Valid Credentials
test('Verify Login With Valid Credentials', async ({ loginpage, page }) => {
    await loginpage.login(
        process.env.OPENCART_EMAIL!,
        process.env.OPENCART_PASSWORD!
    );

    await expect(page).toHaveURL(/route=account\/account/);
});
