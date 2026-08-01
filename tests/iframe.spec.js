import{test,expect} from '@playwright/test';
test("iframe handling",async({page})=>{
    await page.goto("https://vinothqaacademy.com/iframe/");
    const allframes=await page.frames();
    console.log("total no of frames="+allframes.length);
    for(let f of allframes)
    {
        console.log("fullname="+f.name());
        console.log("frameurl="+f.url());

    }
    const firstframe=await page.frame("employeetable");
    await firstframe.locator("#nameInput").fill("playwright");
    await page.waitForTimeout(3000);
});