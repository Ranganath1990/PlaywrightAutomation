import { test, expect } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';
import { LoginPage } from '../src/pages/LoginPage';

let loginpage:LoginPage;
let homepage:HomePage;

test.beforeEach(async({page})=>{
loginpage=new LoginPage(page);
await loginpage.navigateToLoginPage();
await loginpage.login('vaetliving100@gmail.com','Imaginea@1234');
homepage = new HomePage(page);
 await homepage.navigateToHomePage();

});

    // 1. Verify Homepage Title
    test('Verify Homepage Title', async () => {
        const title = await homepage.getHomePageTitle();
        expect(title).toContain('Your Store');
    });

    // 2. Verify Logo Visibility
    test('Verify Logo Visibility', async () => {
        expect(await homepage.isLogoVisible()).toBeTruthy();
    });

       // 3. Verify Search Box Visibility
    test('Verify Search Box Visibility', async () => {
        expect(await homepage.isSearchBoxVisible()).toBeTruthy();
    });

  // 4. Verify Shopping Cart Visibility
    test('Verify Shopping Cart Visibility', async () => {
        expect(await homepage.isShoppingCartVisible()).toBeTruthy();
    });

    // 5. Verify My Account Visibility
    test('Verify My Account Visibility', async () => {
        expect(await homepage.isMyAccountVisible()).toBeTruthy();
    });

     // 6. Verify Wish List Visibility
    test('Verify Wish List Visibility', async () => {
        expect(await homepage.isWishListVisible()).toBeTruthy();
    });

     // 7. Verify Product Search
    test('Verify Product Search', async ({ page }) => {
        await homepage.searchProduct('MacBook');

        await expect(page).toHaveURL(/route=product\/search/);
        await expect(page.locator('#content')).toContainText('MacBook');
    });

       // 8. Verify Shopping Cart Navigation
    test('Verify Shopping Cart Navigation', async ({ page }) => {
        await homepage.clickShoppingCart();

        await expect(page).toHaveURL(/route=checkout\/cart/);
    });

    // 9. Verify My Account Navigation
    test('Verify My Account Navigation', async ({ page }) => {
        await homepage.clickMyAccount();

        await expect(page).toHaveURL(/route=account\/account|route=account\/login/);
    });

// 9. Verify current homepage URL
test('Verify Current Homepage URL', async ({ page }) => {
    const currentUrl = await homepage.getcurrentUrl();
    expect(currentUrl).toBe('https://naveenautomationlabs.com/opencart/');
});
