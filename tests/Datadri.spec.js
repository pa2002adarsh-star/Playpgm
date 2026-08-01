import{ test,expect} from '@playwright/test';
const testdata=require("../Utils/logindata.json");
test.describe("Login Test",function(){
   for(let data of testdata){
    test(`fb login ${data.email}`,async({page})=>{
        await page.goto("https://keralaproperty.in/member/login/");
        await page.locator("#ulogin").fill(data.email);
        await page.locator("#upass").fill(data.pass);
        await page.locator("#sub_logbtn").click();
    });

   
   }});