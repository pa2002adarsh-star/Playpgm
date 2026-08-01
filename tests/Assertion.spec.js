import{ test, expect }from '@playwright/test';
test.beforeEach(async({ page }) =>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
    //test.beforeeach is used to run this block of code before every test
});
test("title verify",async({ page }) =>{
await expect(page).toHaveTitle("Rediff");
});
test("button disable",async({page}) =>{
    await expect(page.locator("#Register")).toBeDisabled();
});
test("button enabled",async({page}) =>{
    await expect(page.locator("#Register")).toBeEnabled();
});
test("field editable",async({page})=>{
    await expect(page.getByPlaceholder("enter your full name")).toBeEditable();
});
test("logo visibility",async({page})=>{
    await expect(page.getByTitle("Rediffmail")).toBeVisible();

});
//test.only->run only this test & skip all other tests




