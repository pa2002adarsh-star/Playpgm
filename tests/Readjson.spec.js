import{test,expect} from '@playwright/test';
const data=require("../Utils/testdata.json");
test("kp login",async({page})=>{
    await page.goto("https://keralaproperty.in/member/login/");
    await page.locator("#ulogin").fill(data.email);
    await page.locator("#upass").fill(data.pass)
    await page.locator("#sub_logbtn").click();
});