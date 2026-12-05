export class LoginPage
{
    constructor(page)
    {

        this.page=page
        this.username=page.locator('#user-name')
        this.password=page.locator('#password')
        this.button=page.locator('#login-button')
        this.errorMsg = page.locator('//h3[@data-test="error"]')
    }
    async openapplication()
    {
        await this.page.goto('https://www.saucedemo.com/')
    }
    async login(username,password)
    {
        await this.username.fill(username)
        await this.password.fill(password)
        await this.button.click()
    }
}
