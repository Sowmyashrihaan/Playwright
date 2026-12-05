/* visual testing in PR verifies the visual appearence of a webpage
by comparing the current screenshot with a previously saved baseline screenshot.
For a static page, capture the baseline using toHavescreenshot(), then
run the test again to detect unexpected changes in layout, colours, forms or
other UI elements.
Q. How does Visual testing working?
1)capture the baseline screenhot.
take the first screeshot of the page this becomes the expected appearence 
call the baseline scrreenshot
2)Run the test again. 
pR capture the new sreenshot of the same page.
3)Compare screenshot
pR compares the new screenshots with the baseline and reports visual defects.

Q. What can visual test detect?
1. Login button moved to a differnt position.
2. Background color change.
3. Font size of text alignment change.
4. Logo disappear.
5. input fieldes become wider or narrow.

//normal code for run npx playwright test 
--update-snapshots
then again run normally then compare with normal

*/

import{test,expect} from '@playwright/test'

test('visual testing1',async ({page})=>{
await page.goto('https://www.saucedemo.com/')
await page.waitForLoadState('networkidle')
await expect(page).toHaveScreenshot('loginpage.png',{threshold:0})
//threshold : how much visual differene (per pixel)is allowed
//0 strict (no diffenence allowed)
//0.1 - very small diffenece allowed.
//0.2 small differnce allowed
//1 - large differnce allowed.


})

test('visual testing2',async ({page})=>{
await page.goto('https://selenium.qabible.in/index.php')
await page.waitForLoadState('networkidle')
await page.locator('//div[@id="carouselExampleIndicators"]').evaluate(
    element=>element.style.display= "none"//hide the element from the page
)
    await expect(page).toHaveScreenshot('obsqurademosite.png',{threshold:0.2})
await page.waitForTimeout(3000)
})

test('visual testing3', async({page})=>{

await page.goto('https://www.saucedemo.com')
expect(await page.screenshot()).toMatchSnapshot('saucedemo.png')

})