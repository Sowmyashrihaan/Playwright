# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: clientapp.spec.js >> client app login
- Location: tests\clientapp.spec.js:3:5

# Error details

```
Error: locator.isVisible: Error: strict mode violation: locator('.inventory_item_name') resolved to 6 elements:
    1) <div class="inventory_item_name " data-test="inventory-item-name">Sauce Labs Backpack</div> aka locator('[data-test="item-4-title-link"]')
    2) <div class="inventory_item_name " data-test="inventory-item-name">Sauce Labs Bike Light</div> aka locator('[data-test="item-0-title-link"]')
    3) <div class="inventory_item_name " data-test="inventory-item-name">Sauce Labs Bolt T-Shirt</div> aka locator('[data-test="item-1-title-link"]')
    4) <div class="inventory_item_name " data-test="inventory-item-name">Sauce Labs Fleece Jacket</div> aka locator('[data-test="item-5-title-link"]')
    5) <div class="inventory_item_name " data-test="inventory-item-name">Sauce Labs Onesie</div> aka locator('[data-test="item-2-title-link"]')
    6) <div class="inventory_item_name " data-test="inventory-item-name">Test.allTheThings() T-Shirt (Red)</div> aka locator('[data-test="item-3-title-link"]')

Call log:
    - checking visibility of locator('.inventory_item_name')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e10]: Swag Labs
        - button "Cart, 1 items" [ref=e13]:
          - generic [ref=e14]: "1"
      - generic [ref=e15]: Your Cart
    - main [ref=e17]:
      - generic [ref=e18]:
        - generic [ref=e19]:
          - generic [ref=e20]: QTY
          - generic [ref=e21]: Description
          - generic [ref=e22]:
            - generic [ref=e23]: "1"
            - generic [ref=e24]:
              - button "View details for Sauce Labs Backpack" [ref=e25]:
                - generic [ref=e26]: Sauce Labs Backpack
              - generic [ref=e27]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
              - generic [ref=e28]:
                - generic [ref=e29]: $29.99
                - button "Remove" [ref=e30] [cursor=pointer]
        - generic [ref=e31]:
          - button "Continue Shopping" [ref=e32] [cursor=pointer]
          - button "Checkout" [ref=e33] [cursor=pointer]
  - contentinfo [ref=e34]:
    - list [ref=e35]:
      - listitem [ref=e36]:
        - link "X" [ref=e37]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e38]:
        - link "Facebook" [ref=e39]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e40]:
        - link "LinkedIn" [ref=e41]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e42]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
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
  13 | console.log(await page.locator(".inventory_item_name").last().textContent())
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
> 35 | expect (await page.locator(".inventory_item_name").isVisible()).toBeTruthy()
     |                                                    ^ Error: locator.isVisible: Error: strict mode violation: locator('.inventory_item_name') resolved to 6 elements:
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