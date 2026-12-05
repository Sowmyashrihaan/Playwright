import{test,expect} from '@playwright/test'
test('form submit',async({page})=>{
await page.goto("https://selenium.qabible.in/form-submit.php")
await page.locator('#validationCustom01').fill("Sowmya")
await page.locator('#validationCustom02').fill("Pradeep")
await page.locator('#validationCustomUsername').fill("sow@gmail.com")
await page.locator('#validationCustom03').fill("birmingham")
await page.locator('#validationCustom04').fill("UK")
await page.locator('input[placeholder="Zip"]').fill('680505')
await page.locator('button[type="submit"]').click()
await page.waitForTimeout(3000)
})