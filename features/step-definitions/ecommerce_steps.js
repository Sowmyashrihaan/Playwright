const { Given, Then, When } = require("@cucumber/cucumber");
const { chromium, expect } = require("@playwright/test");

Given('the username {string} and password {string} and click on the login button', async function (username, password) {
/*const browser = await chromium.launch({headless:false})
const context = await browser.newContext()
this.page = await context.newPage()*/
    await this.page.goto("https://www.saucedemo.com/")
    await this.page.locator('#user-name').fill(username)
    await this.page.locator('#password').fill(password)
    await this.page.locator("#login-button").click()
});

When('the dashboard is displayed and the product {string} is added to cart and click on the button to move to mycart', async function (productName) {
  console.log("hello")  
  const product = this.page.locator(".inventory_item_name");
  const count = await this.page.locator(".inventory_item_name").count();
  console.log(count);
  for (let i = 0; i < count; i++) {
    if ((await product.nth(i).textContent()) === productName) {
      await this.page
        .locator(".inventory_item")
        .nth(i)
        .locator("//button[text()='Add to cart']")
        .click();
      break;
    }
  }

  await this.page.locator("#shopping_cart_container").click();
});


Then('the mycart is displayed and click on the checkout button', async function () {
  expect(await this.page.locator(".inventory_item_name").isVisible()).toBeTruthy()
  await this.page.locator("#checkout").click()
});

When('the shipping details are entered and the continue button is clicked', async function () {
  await this.page.locator('#first-name').fill("Sowmya")
await this.page.locator('#last-name').fill("VVVV")
await this.page.locator('#postal-code').fill("680505")
await this.page.locator('#continue').click()
});

Then('the summary page is displayed', async function () {
expect (await this.page.locator('.inventory_item_name').isVisible()).toBeTruthy()
console.log(await this.page.locator('.summary_subtotal_label').textContent())
});

When('the finish button is clicked', async function () {
 await this.page.locator('#finish').click()
});

Then('the product is ordered and we get a message -Thank you for your order!', async function () {
  await expect(this.page.locator('.complete-header')).toHaveText("Thank you for your order!")
});

//from terminal

Given('Login to shopping cart application using Invalid username {string} and password {string}', async function (username, password) {
  await this.page.goto("https://www.saucedemo.com/")
    await this.page.locator('#user-name').fill(username)
    await this.page.locator('#password').fill(password)
    await this.page.locator("#login-button").click() 
});

Then('verify the error message displayed', async function () {
  await expect(this.page.locator(".error-message-container.error")).toHaveText('Epic sadface: Username and password do not match any user in this service')
});






