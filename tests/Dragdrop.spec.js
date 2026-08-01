import{test,expect} from '@playwright/test';
 test("Drag and drop",async({page})=>{
    await page.goto("https://webdriveruniversity.com/Actions/index.html")
    const src=page.locator('#draggable');
    const dest=page.locator('#droppable');
    await src.dragTo(dest);
    await page.waitForTimeout(3000);
});

// //mouse over
// test("Mouse hover",async({page})=>{
//     await page.goto("https://www.ebay.com/");
//     await page.waitForLoadState();
//     await page.locator('xpath=//*[@id="vl-flyout-nav"]/ul/li[2]/a/span').hover();
//     await page.getByRole("link",{name: "Computers, tablets and network hardware"}).click();
// });