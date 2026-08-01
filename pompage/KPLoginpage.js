export class KPLoginpage{
    constructor(page)
    {
        this.usernameField=page.locator("#ulogin");
        this.passwordField=page.locator("#upass")
        this.loginButton=page.locator("#sub_logbtn");
    }
    async setvalues(username,password){
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        
    }
    async loginclick()
    {
        await this.loginButton.click();
        
    }
}