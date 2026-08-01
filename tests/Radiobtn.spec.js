import{test,page, expect} from '@playwright/test';
test.beforeEach(async({page})=>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");

});
test("Radio button",async({page})=>{
    let femaleradio=page.getByLabel("Female");
    let femalecheck= await femaleradio.isChecked();
    if(!femalecheck)
    {
        await femaleradio.check();

    }
    await page.waitForTimeout(3000);
    await expect(femaleradio).toBeChecked();

});
//npx playwright test Radiobtn.spec.js --headed --project=chromium