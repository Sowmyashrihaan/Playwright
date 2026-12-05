/*import{test,expect} from '@playwright/test'


test('sss',async({page})=>{
await page.goto("https://www.flipkart.com/")
})

test('get title',async({page})=>{
    await page.goto("https://www.flipkart.com/")
   const title = page.title()
   console.log(title)
   await page.waitForTimeout(3000)
})

test('get url',async({page})=>{
   await page.goto("https://www.flipkart.com/")
    const url=page.url()
    expect(page).toHaveTitle("online shopping")
    await page.waitForTimeout(3000)
})
test('csslocators',async({page})=>{
await page.goto("https://selenium.qabible.in/simple-form-demo.php")
const message=page.locator('#single-input-field')
await message.fill("input here")
const showmessage=page.locator('#button-one')
await showmessage.click()
await page.waitForTimeout(3000)
const value1=page.locator('#value-a')
await value1.fill("10")
const value2=page.locator('#value-b')
await value2.fill("20")
const btn=page.locator('#button-two')
await btn.click()
await page.waitForTimeout(3000)
})
test('verify playwright locators',async({page})=>{
await page.goto("https://www.flipkart.com/")

})
test('Verify altbytext',async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
const logo = page.getByAltText("Bootstrap 4 slider with text animation")
await logo.click()
    await expect(logo).toBeVisible()
})
test('Verify getByrole',async({page})=>{
 await page.goto('https://demo.nopcommerce.com/')
 await page.waitForTimeout(3000)
 await page.getByRole("link",{name: "Register"}).click()
 await page.waitForTimeout(3000)
 await expect(page.getByRole("heading",{name: "Register"})).toBeVisible()
 await page.waitForTimeout(3000)

 await page.getByLabel('First name:').fill("john")
 await page.getByLabel('Last name:').fill("Federy")
 await page.getByLabel('Email:').fill("abc@gmail.com")
})
test('checkbox-demo',async ({page})=>{
 page.goto('https://selenium.qabible.in/check-box-demo.php')
await page.locator('#gridCheck').check()
const ccc= page.locator('#gridCheck').isChecked()
console.log("value checked",ccc)
await page.waitForTimeout(3000)
 })
test('inputbox' , async ({page})=>{
    page.goto('https://demoqa.com/automation-practice-form')
    //assertions
    await expect(await page.locator('#firstName')).toBeVisible()
    await expect(await page.locator('#firstName')).toBeEmpty()
    await expect(await page.locator('#firstName')).toBeEnabled()
    await expect(await page.locator('#firstName')).toBeEditable()

    await page.locator('#firstName').fill("John")
    await page.waitForTimeout(3000)
})
test('radiobutton', async ({page})=>{
    await page.goto('https://demoqa.com/automation-practice-form')

    await page.locator('//input[@value="Male"]').check()
    await page.waitForTimeout(3000)
    //assertions
    await expect(await page.locator('//input[@value="Male"]')).toBeChecked()
    //await expect(await page.locator('//input[@value="Male"]')).isChecked()
    const status = page.locator('//input[@value="Male"]').isChecked()
    console.log(status)

    //await expect(await page.locator('#gender-radio-2')).isChecked()

})

test('date validation',async ({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
//await page.locator('#datepicker').fill('03/16/2023')
await page.fill('#datepicker','03/16/2023')
await page.waitForTimeout(6000)
})
test('mouse event1',async({page})=>{

    await page.goto('https://selenium.qabible.in/index.php')
    await page.locator('#others').hover()
    await page.waitForTimeout(6000)
})
test('mouse event2',async({page})=>{
await page.goto('https://selenium.qabible.in/drag-drop.php')
await page.locator('//span[text()="Draggable n°1"]').dragTo(page.locator('#mydropzone'))
 await page.waitForTimeout(6000)
})
test('checkbox1',async ({page})=>{

    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    await page.locator('//input[@value="option-1"]').check()
    await page.waitForTimeout(6000)
})
test('checkbox2',async ({page})=>{

    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    await page.locator('//input[@value="option-1"]').check()
    await page.waitForTimeout(6000)
await page.locator('//input[@value="option-1"]').uncheck()
    await page.waitForTimeout(6000)
})
test('checkbox3',async ({page})=>{

    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
await page.locator('//input[@value="option-4"]').check()
await page.waitForTimeout(3000)
await page.locator('//input[@value="option-4"]').check()
await page.waitForTimeout(3000)
})
test('radio1',async({page})=>{

    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    await page.locator('//input[@value="green"]').check()
    await expect(await page.locator('//input[@value="green"]')).toBeChecked()
     const status =  page.locator('//input[@value="green"]').isChecked()
     expect(status).toBeTruthy()
    await page.waitForTimeout(3000)
})
*/