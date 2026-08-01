import { SaucedemoBasePage } from "./SaucedemoBasePage";
export class SaucedemoLogin extends SaucedemoBasePage
{
    constructor(page)
    {
        super(page); //used to call the methods and constructor in base page
        this.usernametextbox=page.locator("#user-name");
        this.passwordtextbox=page.locator("#password");
        this.loginbutton=page.locator("#login-button");

    }
    async login(username,pswd)
    {
        await this.usernametextbox.fill(username)
        await this.passwordtextbox.fill(pswd)
        await this.loginbutton.click();

    }
}