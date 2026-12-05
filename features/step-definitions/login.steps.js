//import { Given, When, Then} from '@cucumber/cucumber'
//import { Chromium } from '@playwright/test' //chromiun is the browser engine 
//used to launch the chrome browser
const {chromium} = require ('@playwright/test')
const {Given,When,Then} = require('@cucumber/cucumber')

let browser
let page

Given('user is on the login page', async function() {
   browser = await chromium.launch({headless : false})
    page = await browser.newPage() //this opens a new age
await page.goto('https://www.saucedemo.com/')
})
When('user enters valid user name and password', async function() {
    const username = page.locator('#user-name')
    await username.fill('standard_user')
    const password = page.locator('#password')
    await password.fill('secret_sauce')
    const loginbutton = page.locator('#login-button')
    await loginbutton.click()
})
Then('user should be logged in',async function(){
await page.locator('.inventory_item').first().isVisible()
})