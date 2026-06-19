import {test, expect} from '@playwright/test';
import LoginPage from "../pages/LoginPage";
import HomePage from "../pages/homePage";


test('Login Test00', async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.enterUsername('Admin');
    await loginPage.enterPassword('admin123');

    await loginPage.clickLoginButton();
    const homePage = new HomePage(page);
    await homePage.getWelcomeMessage();
})


test('Login Test01', async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.enterUsername('Admin');
    await loginPage.enterPassword('admin1234');
    await loginPage.clickLoginButton();

    await expect(page.locator("xpath=//p[text()='Invalid credentials']")).toBeVisible({ timeout: 5000 });
})

test('Login Test02', async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.enterUsername('test');
    await loginPage.enterPassword('admin123');          
    await loginPage.clickLoginButton();

     await expect(page.locator("xpath=//p[text()='Invalid credentials']")).toBeVisible({ timeout: 5000 });
})

test('Login Test03', async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.enterUsername('Admin');
    await loginPage.enterPassword('test');  
    await loginPage.clickLoginButton();

    await expect(page.locator("xpath=//p[text()='Invalid credentials']")).toBeVisible({ timeout: 5000 });
})
