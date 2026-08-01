import{ test, expect} from '@playwright/test';
test("Fileupload", async({page})=>
{
    

    
    await page.goto("https://demo.automationtesting.in/FileUpload.html");
     const uploadbutton=await page.locator("#input-4");
     uploadbutton.setInputFiles("D:\adrash.pdf");
    

 await page.waitForTimeout(3000);
});