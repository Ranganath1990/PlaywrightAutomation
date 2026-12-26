import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

    private logo: Locator;
    private searchBox: Locator;
    private searchButton: Locator;
    private shoppingCart: Locator;
    private myAccount: Locator;
    private wishList: Locator;
    private desktopsMenu: Locator;
    private laptopsMenu: Locator;
    private componentsMenu: Locator;

    constructor(page:Page){
    super(page)
    this.logo = page.locator('#logo');
    this.searchBox = page.locator('input[name="search"]');
    this.searchButton = page.locator('#search button');
   this.shoppingCart = page.getByRole('link', {
    name: 'Shopping Cart'
});
  this.myAccount = page.getByRole('link', {
    name: 'My Account',
    exact: true
}).first();
    this.wishList = page.getByRole('link', { name: 'Wish List' });
    this.desktopsMenu = page.getByRole('link', { name: 'Desktops' });
    this.laptopsMenu = page.getByRole('link', { name: 'Laptops & Notebooks' });
    this.componentsMenu = page.getByRole('link', { name: 'Components' });
 }

  // Navigation
    async navigateToHomePage(): Promise<void> {
        await this.page.goto('https://naveenautomationlabs.com/opencart/');
    }
    
       async searchProduct(productName: string): Promise<void> {
        await this.searchBox.fill(productName);
        await this.searchButton.click();
    }

   async clickShoppingCart(): Promise<void> {
    await this.shoppingCart.click();
}

     async clickMyAccount(): Promise<void> {
        await this.myAccount.click();
    }
     async clickWishList(): Promise<void> {
        await this.wishList.click();
    }

    async clickDesktops(): Promise<void> {
        await this.desktopsMenu.click();
    }

    async clickLaptops(): Promise<void> {
        await this.laptopsMenu.click();
    }

    async clickComponents(): Promise<void> {
        await this.componentsMenu.click();
    }

     // Visibility checks
    async isLogoVisible(): Promise<boolean> {
        return await this.logo.isVisible();
    }

    async isSearchBoxVisible(): Promise<boolean> {
        return await this.searchBox.isVisible();
    }

    async isShoppingCartVisible(): Promise<boolean> {
        return await this.shoppingCart.isVisible();
    }

    async isMyAccountVisible(): Promise<boolean> {
        return await this.myAccount.isVisible();
    }

    async isWishListVisible(): Promise<boolean> {
        return await this.wishList.isVisible();
    }
  async getHomePageTitle(): Promise<string> {
        return await this.page.title();
    }

    async getcurrentUrl(): Promise<string> {
        return await this.page.url();
    }
}
