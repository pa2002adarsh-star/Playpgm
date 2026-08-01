import{ test, expect} from '@playwright/test';
test("loginorange",async ({ page }) =>{
    await page.goto("file:///C:/Users/pa200/OneDrive/Documents/luminar/project.html");
    await page.waitForTimeout("5000");
    await page.getByRole('text')

}