# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: logintestjson2.spec.js >> verify login with valid credentials locked_out_usersecret_sauce
- Location: tests\logintestjson2.spec.js:8:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.saucedemo.com/inventory.html"
Received: "https://www.saucedemo.com/"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en">…</html>
       - unexpected value "https://www.saucedemo.com/"

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username": locked_out_user
    - textbox "Password": secret_sauce
    - alert:
      - button "Dismiss error"
      - text: "Epic sadface: Sorry, this user has been locked out."
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
  - text: secret_sauce
```

# Test source

```ts
  1  | import{test,expect} from '@playwright/test'
  2  | 
  3  | import {LoginPage} from '../pages/loginpage'
  4  | import dataset from '../tests/utils/testdata2.json'
  5  | for(const data of dataset)
  6  | {
  7  | 
  8  | test(`verify login with valid credentials ${data.username}${data.password}`,async ({page})=>{
  9  |     const loginpage=new LoginPage(page)
  10 |     //const username1 = validlogindata.username
  11 |     //const password1 = validlogindata.password
  12 |     await loginpage.openapplication()
  13 |     await loginpage.login(data.username,data.password)
> 14 | await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
     |                    ^ Error: expect(page).toHaveURL(expected) failed
  15 | })
  16 | }
  17 | 
```