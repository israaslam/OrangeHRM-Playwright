import {expect, Page} from '@playwright/test';

export default class HomePage {

    private readonly welcomeMessage = "role=heading[name='Dashboard']";
    constructor(private page: Page) {}

    async getWelcomeMessage() {
    
         const message = this.page.locator(this.welcomeMessage);
         await expect(message).toBeVisible();
         const messageText = await message.textContent();
         console.log('Title text is', messageText);
         return messageText;
    }
}