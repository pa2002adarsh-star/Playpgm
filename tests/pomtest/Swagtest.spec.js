import{test} from '@playwright/test';
import { SaucedemoLogin } from '../../pompage/SaucedemoLogin';
test.describe('saucedemo',()=>{
    let log;
    test.beforeEach("saucetest",async({page})=>{
        await page.goto("https://www.saucedemo.com/");
        log=new SaucedemoLogin(page);
        await log.login("standard_user","secret_sauce");
        await page.waitForTimeout(3000);
        await log.verifyURL("https://www.saucedemo.com/inventory.html");

    
});
test("login title",async()=>{
    await log.verifyTitle("Swag Labs");
});
})