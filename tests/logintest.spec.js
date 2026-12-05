
import{test,expect} from '@playwright/test'

import {LoginPage} from '../pages/loginpage'

test('verify login with valid credentials',async ({page})=>{
    const loginpage=new LoginPage(page)
    const username = 'standard_user'
    const password ='secret_sauce'
    await loginpage.openapplication()
    await loginpage.login(username,password)
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
})
test('login page test - invalid password',async ({page})=>{
const loginpage = new LoginPage(page)
const username = 'standard_user'
const password = 'password@123'
await loginpage.openapplication()
await loginpage.login(username,password)
await expect(loginpage.errorMsg).toBeVisible()
await expect(loginpage.errorMsg).toHaveText('Epic sadface: Username and password do not match any user in this service')
})
test('login page test - invalid username',async ({page})=>{
const loginpage = new LoginPage(page)
const username = 'standarduser'
const password = 'secret_sauce'
await loginpage.openapplication()
await loginpage.login(username,password)
await page.waitForTimeout(3000)
await expect(loginpage.errorMsg).toBeVisible()
//await expect(loginpage.errorMsg).toHaveText('Epic sadface: Username and password do not match any user in this service')
})
test('login page test - invalid username and invalid password',async ({page})=>{
const loginpage = new LoginPage(page)
const username = 'standuser'
const password = 'secretsauce'
await loginpage.openapplication()
await loginpage.login(username,password)
await page.waitForTimeout(3000)
await expect(loginpage.errorMsg).toBeVisible()
//await expect(loginpage.errorMsg).toHaveText('Epic sadface: Username and password do not match any user in this service')
})


