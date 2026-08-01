import{ test,expect}from '@playwright/test';
test.only("nontrying assertion",async()=>{
    //tobefalsy()-> value should be null/undefined/false/0
    let falsevalue=null;
    expect(falsevalue=null).toBeFalsy();
//tobetruthy()-value should not be null/undifined/false/0
    let password="abc";
    expect(password).toBeTruthy();
//tobenull-value should exactly null
    let nullvalue=null;
    expect(nullvalue).toBeNull();
    //tocontain()->String should contain a substring
    let message="account succeeefully created";
    expect(message).toContain("created");
});
//npx playwright test login.spec.js --headed --project=chromium