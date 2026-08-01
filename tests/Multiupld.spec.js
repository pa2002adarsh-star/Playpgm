import{ test,expect} from '@playwright/test';
test("singleupload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
     const FileUpload=await page.locator("#singleFileInput");
     await FileUpload.scrollIntoViewIfNeeded();
     FileUpload.setInputFiles("D:\adrash.pdf");
     await page.waitForTimeout(3000);


      const multiple=page.locator("#multipleFilesInput");
      multiple.setInputFiles(["D:\adrash.pdf","D:\adrash.pdf"]);
      await page.waitForTimeout(3000);
});