import { test, expect } from '@playwright/test'; // import test & expect functions

test("first test", async ({ page }) => { // create test and get browser page

    console.log("First test msg");

    await page.goto("https://www.facebook.com");

    expect("heloo luminar").toContain("luminar"); // check if text contains 'luminar'

    // expect("heloo luminar").toBe("luminar");
    // check if text is exactly 'luminar' (this will fail)

});

test("second test", async () => {

    console.log("second test msg");

});