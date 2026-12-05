import{test,expect} from '@playwright/test'
test('loginauto1',async ({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill("error_user")
await page.locator('#password').fill("secret_sauce")
await page.locator('#login-button').click()
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
await page.waitForTimeout(3000)
})

test('incorrect password',async ({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill("error_user")
await page.locator('#password').fill("Password")
await page.locator('#login-button').click()
await expect(page.locator('//button[@data-test="error-button"]')).toBeVisible()
await page.waitForTimeout(3000)
})
test('incorrect username',async ({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill("username")
await page.locator('#password').fill("secret_sauce")
await page.locator('#login-button').click()
await expect(page).toHaveURL('https://www.saucedemo.com/')
await page.waitForTimeout(3000)
})

test('incorrect usernamepassword',async ({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill("username")
await page.locator('#password').fill("password")
await page.locator('#login-button').click()
await expect(page.locator('//h3[contains(text(),"Epic sadface: Username and password do not")]')).toContainText("Epic sadface: Username and password do not match any user in this service")
//console.log(await page.locator('//h3[contains(text(),"Epic sadface: Username and password do not")]')).textContent()
await page.waitForTimeout(3000)
})
