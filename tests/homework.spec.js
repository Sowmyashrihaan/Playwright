import{test,expect} from '@playwright/test'
test('single check box',async({page})=>{
await page.goto("https://selenium.qabible.in/check-box-demo.php")
const  msg1 = page.locator('#gridCheck')
await msg1.check()
await expect(msg1).toBeChecked()
const msg = await page.locator('#message-one').isEnabled()
console.log(msg)
await page.waitForTimeout(3000)
})

test('multiple check box',async({page})=>{
    await page.goto("https://selenium.qabible.in/check-box-demo.php")
    await page.locator('#check-box-one').click()
    await page.locator('#check-box-two').click()
    await page.waitForTimeout(3000)
    await page.locator('//input[@value="Select All"]').click()
    await page.waitForTimeout(3000)

})