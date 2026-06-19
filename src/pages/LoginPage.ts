import {Page} from '@playwright/test';
import HomePage from './homePage';

export default class LoginPage {


    private readonly usernameInput = 'xpath=//input[@placeholder="Username"]';
    private readonly passwordInput = 'xpath=//input[@placeholder="Password"]';
    private readonly loginButton = 'xpath=//button[@type="submit"]';

  
    constructor(private page: Page) {}

    async navigateToLoginPage() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }   

    async enterUsername(username: string) {
        await this.page.fill(this.usernameInput, username);
    }

    async enterPassword(password: string) {
        await this.page.fill(this.passwordInput, password);
    }   

    async clickLoginButton() {
        try {
        await this.page.
        locator(this.loginButton).click();
        console.log('Clicked login button');
       }
        catch(error) {
            console.error('Error clicking login button:, ${error}');
            throw error;
        }
    
    }
}
   /* async login(username: string, password: string) {
        await this.enterUsername(username);
        await this.enterPassword(password);
    }  
*/
