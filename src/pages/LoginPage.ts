import {Page,Locator} from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage{
//Locators
 
private emailInput:Locator;
private passswordInput:Locator;
private loginButton:Locator;
private forgottenPaswordlink:Locator;
private errorMessage:Locator;

constructor(page:Page){
super(page);
this.emailInput=page.getByLabel('E-Mail Address');
 this.passswordInput= page.getByLabel('Password');
this.loginButton=page.getByRole('button', { name: 'Login' });
this.forgottenPaswordlink=page.getByRole('link', {
            name: 'Forgotten Password'
        });
  this.errorMessage=this.errorMessage = page.getByRole('alert');    

}
//Navigate to login page
 async navigateToLoginPage():Promise<void> {
await this.page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

}
  // Get Login Page Title
  async getLoginPageTitle():Promise<String>{
    return await this.page.title();
  }

      // Complete Login
      async login(email:string,password:string):Promise<void> {
      await this.emailInput.fill(email);
      await this.passswordInput.fill(password);
       await this.loginButton.click();
 }

  // Check Forgot Password Link Visibility
     async isForgotPasswordLinkVisible(): Promise<boolean>{

            return await this.forgottenPaswordlink.isVisible();
     }

     async isErrorMessageVisible(): Promise<boolean> {
    return await this.errorMessage.isVisible();
}

// Get Error Message Text
async getErrorMessage(): Promise<string | null> {
    return await this.errorMessage.textContent();
}

}