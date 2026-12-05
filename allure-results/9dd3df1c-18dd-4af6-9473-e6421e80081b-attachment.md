# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visualtesting.spec.js >> visual testing
- Location: tests\visualtesting.spec.js:53:5

# Error details

```
Error: A snapshot doesn't exist at C:\Users\Sowmya\Documents\Playwright\tests\visualtesting.spec.js-snapshots\saucedemo-chromium-win32.png, writing actual.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]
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
  1  | /* visual testing in PR verifies the visual appearence of a webpage
  2  | by comparing the current screenshot with a previously saved baseline screenshot.
  3  | For a static page, capture the baseline using toHavescreenshot(), then
  4  | run the test again to detect unexpected changes in layout, colours, forms or
  5  | other UI elements.
  6  | Q. How does Visual testing working?
  7  | 1)capture the baseline screenhot.
  8  | take the first screeshot of the page this becomes the expected appearence 
  9  | call the baseline scrreenshot
  10 | 2)Run the test again. 
  11 | pR capture the new sreenshot of the same page.
  12 | 3)Compare screenshot
  13 | pR compares the new screenshots with the baseline and reports visual defects.
  14 | 
  15 | Q. What can visual test detect?
  16 | 1. Login button moved to a differnt position.
  17 | 2. Background color change.
  18 | 3. Font size of text alignment change.
  19 | 4. Logo disappear.
  20 | 5. input fieldes become wider or narrow.
  21 | 
  22 | //normal code for run npx playwright test 
  23 | --update-snapshots
  24 | then again run normally then compare with normal
  25 | 
  26 | */
  27 | 
  28 | import{test,expect} from '@playwright/test'
  29 | 
  30 | /*test('visual testing',async ({page})=>{
  31 | await page.goto('https://www.saucedemo.com/')
  32 | await page.waitForLoadState('networkidle')
  33 | await page.expect(page).toHaveScreenshot('loginpage.png',{threshold:0})
  34 | //threshold : how much visual differene (per pixel)is allowed
  35 | //0 strict (no diffenence allowed)
  36 | //0.1 - very small diffenece allowed.
  37 | //0.2 small differnce allowed
  38 | //1 - large differnce allowed.
  39 | 
  40 | 
  41 | })
  42 | 
  43 | test('visual testing2',async ({page})=>{
  44 | await page.goto('https://selenium.qabible.in/index.php')
  45 | await page.waitForLoadState('networkidle')
  46 | await page.locator('//div[@id="carouselExampleIndicators"]').evaluate(
  47 |     element=>element.style.display= "none"//hide the element from the page
  48 | )
  49 |     await expect(page).toHaveScreenshot('obsqurademosite.png',{threshold:0.2})
  50 | await page.waitForTimeout(3000)
  51 | })
  52 | */
  53 | test('visual testing', async({page})=>{
  54 | 
  55 | await page.goto('https://www.saucedemo.com')
> 56 | expect(await page.screenshot()).toMatchSnapshot('saucedemo.png')
     |                                 ^ Error: A snapshot doesn't exist at C:\Users\Sowmya\Documents\Playwright\tests\visualtesting.spec.js-snapshots\saucedemo-chromium-win32.png, writing actual.
  57 | 
  58 | })
```