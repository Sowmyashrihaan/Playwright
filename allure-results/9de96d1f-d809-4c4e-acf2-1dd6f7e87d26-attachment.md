# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: clientapp.spec.js >> client app login
- Location: tests\clientapp.spec.js:3:5

# Error details

```
Error: locator.textContent: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test"
  2  | 
  3  | test("client app login", async ({page})=>{
  4  |     await page.goto("https://www.saucedemo.com/")
  5  |     await page.locator('#user-name').fill("standarduser")
  6  |     await page.locator('#password').fill("secret_sauce")
  7  |     await page.locator("#login-button").click()
  8  | await expect(page.locator(".error-message-container.error")).toHaveText('Epic sadface: Username and password do not match any user in this service')
  9  | await page.locator('#user-name').fill("")
  10 | await page.locator('#user-name').fill("standard_user")
  11 | await page.locator("#login-button").click()
  12 | console.log(await page.locator(".inventory_item_name ").first().textContent())
> 13 | console.log(await page.locator(".inventory_item_name").last().textContent())
     |                                                               ^ Error: locator.textContent: Target page, context or browser has been closed
  14 | console.log(await page.locator(".inventory_item_name").nth(0).textContent())
  15 | console.log(await page.locator(".inventory_item_name").nth(1).textContent())
  16 | console.log(await page.locator(".inventory_item_name").nth(2).textContent())
  17 | console.log(await page.locator(".inventory_item_name").nth(3).textContent())
  18 | console.log(await page.locator(".inventory_item_name").nth(4).textContent())
  19 | console.log(await page.locator(".inventory_item_name").nth(5).textContent())
  20 | 
  21 | const productname = "Sauce Labs Backpack"
  22 | const product = page.locator(".inventory_item_name")
  23 | const count = await product.count()
  24 | console.log(count)
  25 | 
  26 | for(let i = 0;i<count; i++)
  27 | {
  28 |     if(await product.nth(i).textContent()===productname)
  29 |     {
  30 |        await page.locator(".inventory_item").nth(i).locator("text=Add to cart").click()
  31 | break
  32 |     }
  33 | }
  34 | await page.locator("#shopping_cart_container").click()
  35 | expect (await page.locator(".inventory_item_name").isVisible()).toBeTruthy()
  36 | await page.locator("#checkout").click()
  37 | await page.locator('#first-name').fill("Sowmya")
  38 | await page.locator('#last-name').fill("VVVV")
  39 | await page.locator('#postal-code').fill("680505")
  40 | await page.locator('#continue').click()
  41 | expect (await page.locator('.inventory_item_name').isVisible()).toBeTruthy()
  42 | console.log(await page.locator('.summary_subtotal_label').textContent())
  43 | await page.locator('#finish').click()
  44 | await expect(page.locator('.complete-header')).toHaveText("Thank you for your order!")
  45 | 
  46 | })
  47 | 
```