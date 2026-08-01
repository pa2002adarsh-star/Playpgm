import {test, expect } from '@playwright/test';
test.beforeEach(async({ page }) =>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
});
    test.only("copypaste", async({ page }) =>
   {
const fullname=await page.getByPlaceholder("Enter your full name");
//type text into field
await fullname.fill("abc");

await fullname.click();
//copy the text
await page.keyboard.press("Control+A");
await page.keyboard.press("Control+C");

await page.getByPlaceholder("Enter Rediffmail ID").click();
await page.keyboard.press("Control+v");
await page.waitForTiomeout(2000);
 });

//  test("selectlastwords",async({page})=>
//  {
//     const fullname=await page.getByPlaceholder("Enter Rediffmail ID");
//     await fullname.fill("aby mathew");
//     await fullname.click();
//     for(let i=1;i<=6;i++){
//         await page.keyboard.press('shift+ArrowLeft');

//     }
//     await page.keyboard.press('control+A');
//     await page.keyboard.press('Backspace');
//     await page.keyboard.press('Tab');
//     await page.keyboard.press('control+V');
//     await page.keyboard.press(2000)
//  });
 


