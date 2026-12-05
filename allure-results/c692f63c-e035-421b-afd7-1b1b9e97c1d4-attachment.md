# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: clientapp.spec.js >> client app login
- Location: tests\clientapp.spec.js:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('password')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [active] [ref=e11]: standarduser
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import test from "@playwright/test"
  2  | 
  3  | test("client app login", async ({page})=>{
  4  |     await page.goto("https://www.saucedemo.com/")
  5  |     await page.locator('#user-name').fill("standarduser")
> 6  |     await page.locator('password').fill("secret_sauce")
     |                                    ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  7  |     await page.locator("#login-button").click()
  8  | await expect(page.locator(".error-message-container.error")).toHaveText('Epic sadface: Username and password do not match any user in this service')
  9  | await page.locator('#user-name').fill("")
  10 | await page.locator('#user-name').fill("standard_user")
  11 | await page.locator("#login-button").click()
  12 | console.log(await page.locator(".inventory_item_name ").first().textContent())
  13 | console.log(await page.locator(".inventory_item_name").last().textContent())
  14 | 
  15 | })
  16 | 
```