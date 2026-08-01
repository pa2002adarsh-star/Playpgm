import{ test, expect } from '@playwright/test';
test("login",async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    await page.getByPlaceholder("username").fill("standard_user");
    await page.getByPlaceholder("password").fill("secret_sauce");
    await page.locator("#login-button").click();
    //await attribute we use-page.locator("# attribute value") if id
//attribute we use-page.locator(". attribute value") if class
    await page.waitForTimeout(5000);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
});



