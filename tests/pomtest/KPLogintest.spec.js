import{test, expect} from '@playwright/test';
import { KPLoginpage } from '../../pompage/KPLoginpage.js'
test('kp login test',async({page})=>{
    await page.goto("https://keralaproperty.in/member/login/");
    const login=new KPLoginpage(page);
    await login.setvalues('abc@gmail.com','1234');
    await login.loginclick();
    await page.waitForTimeout(3000);
    await expect(page).toHaveURL("https://keralaproperty.in/member/login/");
});