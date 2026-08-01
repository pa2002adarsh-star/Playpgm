import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://keralaproperty.in/member/login/');
  await page.locator('#ulogin').click();
  await page.locator('#ulogin').fill('abc@gmil.com');
  await page.locator('#upass').click();
  await page.locator('#ulogin').fill('abc@gmil.comaa');
  await page.locator('#upass').fill('b1122');
  await page.getByRole('button', { name: 'Login' }).click();
});