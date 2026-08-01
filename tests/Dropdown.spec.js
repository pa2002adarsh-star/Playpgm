import{test, expect} from '@playwright/test';
test.beforeEach(async({page})=>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");

});
test("dropdown",async({page})=>
{
    let daydropdown=page.locator('.day');
    await daydropdown.selectOption("02");
    await page.waitForTimeout(3000);

    let monthdropdown=page.locator('/html/body/div[2]/div[2]/form/div/div[8]/select[2]');
    await monthdropdown.selectOption({label:"JUN"});
    await page.waitForTimeout(3000);

    let yeardropdown=page.locator("/html/body/div[2]/div[2]/form/div/div[8]/select[2]");
    await yeardropdown.selectOption({index:2});
    await page.waitForTimeout(3000);

    const dayvalue=await daydropdown.inputValue();
    console.log("selected date="+dayvalue);

    await page.locator('.day option').count();

});