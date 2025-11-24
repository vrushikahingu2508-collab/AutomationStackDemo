import { expect } from "@playwright/test";


exports.LoginPage = class LoginPage{

    constructor(page){
        this.page = page;
        this.sigInText = "Sign In";
        this.userNameText = "Select Username";
        this.passwordText = "Select Password"
        this.userNameOptionId = "#react-select-2-option-0-0"
        this.passwordOptionId = "#react-select-3-option-0-0"
        this.loginBtn = "//button[@type='submit']"
        this.urlInclude = "?signin=true"
        this.logoutId = "#signin"

    }

    async openApplication(){
        await this.page.goto("https://bstackdemo.com/");
        await  this.page.waitForTimeout(3000)
    }

    async performLogin(){
        await this.page.getByText(this.sigInText).click();
        await this.page.waitForTimeout(3000)
        await this.page.getByText(this.userNameText).click();
        await this.page.locator(this.userNameOptionId).click();
        await this.page.getByText(this.passwordText).click();
        await this.page.locator(this.passwordOptionId).click();
        await this.page.locator(this.loginBtn).click();

    }

    async assertLogin(){
        //partial url
        await expect(this.page).toHaveURL(/signin=true/)
        //full
        await expect(this.page).toHaveURL("https://bstackdemo.com/?signin=true")
        //get url and compare
        let cUrl = this.page.url()
        await expect(cUrl).toBe("https://bstackdemo.com/?signin=true")

    }

    async logout()
    {
        await expect(this.page).toHaveURL("https://bstackdemo.com/")
        await this.page.locator(this.logoutId).click()


    }




}