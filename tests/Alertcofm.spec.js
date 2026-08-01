import{ test,expect } from '@playwright/test';
test.beforeEach(async({ page })=>{
    await page.goto("https://demo.automationtesting.in/Alerts.html");
});
// test("confirmation alert",async({page})=>{
//     await page.getByRole("link",{name:"Alert with OK & Cancel"}).click();
//     page.on('dialog',async dialog=>
//     {
//         expect(dialog.type()).toContain("confirm");
//         console.log(dialog.message());
//         expect(dialog.message()).toContain("Press a Button !");
//         await page.waitForTimeout(3000);
//         dialog.accept();

//     });

//     await page.getByRole("button",{name:"click the button to display a confirm box"}).click();
//     await expect(page.locator("#demo")).toHaveText("You pressed Ok");
// });

//prompt alert
let inputValue="Anu";
test("prompt alert", async({page})=>{
    await page.getByRole("link",{name:"Alert with Textbox "}).click();
    page.on('dialog',async dialog=>
    {
        expect(dialog.type()).toContain("prompt");
        console.log(dialog.message());
        expect(dialog.message()).toContain("Please enter your name");
        
        await dialog.accept(inputValue);
    });

    await page.waitForTimeout(3000);
    await page.getByRole("button",{name:"click the button to demonstrate the prompt box "}).click();
    await expect(page.locator("#demo1")).toHaveText(`Hello ${inputValue} How are you today`);
});
