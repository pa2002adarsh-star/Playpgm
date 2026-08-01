import{ test, expect} from '@playwright/test';
test.beforeEach(async ({page})=>
{
    await page.goto("https://demo.automationtesting.in/Alerts.html");

});
//simple alert
test("simple alert",async({page})=>{
    page.on('dialog',async dialog=>
{
    expect(dialog.type()).toContain("alert");
    console.log(dialog.message());
    expect(dialog.message()).toContain("I am an alert box");
    await page.waitForTimeout(3000);
    await dialog.accept();
})
await page.getByRole("button",{name:"click the button to display an alert box"}).click();
});
