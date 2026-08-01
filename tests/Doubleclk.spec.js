import{ test, expect } from '@playwright/test';
test.beforeEach(async ({page})=>{
    await page.goto("https://demo.guru99.com/test/simple_context_menu.html");
});
// test("right click",async({page})=>{
//     await page.getByText("right click me").click({button: 'right'});
//     page.on('dialog',async dialog=>{
//         expect(dialog.type()).toContain("alert");
//         console.log(dialog.message());
//         await dialog.accept();
//     });
//     await page.locator("//*[@id='authentication']/ul/li[1]/span").click();
// });

//double click

test("double click",async({page})=>{



    page.on('dialog',async dialog=>{

    expect(dialog.type()).toContain("alert");
    console.log(dialog.message());
    await dialog.accept();
});
await page.getByRole("button",{name: "Double-Click Me To See Alert"}).dblclick();

});
