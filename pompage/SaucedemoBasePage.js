import { expect } from "@playwright/test";
export class SaucedemoBasePage
{
    constructor(page)
    {
        this.page=page;
    }
    async navigate(url)
    {
        await this.page.goto(url);

    }
    async verifyURL(expectedurl)
    {
        await expect(this.page).toHaveURL(expectedurl);
    }
    async verifyTitle(expectedtitle)
    {
        await expect(this.page).toHaveTitle(expectedtitle);

    }
    async waitForElementVisible(locator)
    {
        await expect(locator).toBeVisible();  
    }
}