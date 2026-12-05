import{test,expect} from '@playwright/test'
test('check box handling-check',async({page})=>{
   await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html") 
const checkpnt = page.locator('//input[@value="option-4"]')
await checkpnt.check()
await checkpnt.check()//will not check double time 
await page.waitForTimeout(3000)

})

test('check box handling-check-click',async({page})=>{
   await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html") 
const checkpnt1 = page.locator('//input[@value="option-1"]')
await checkpnt1.click()
await checkpnt1.click()//it will click multilple time
await page.waitForTimeout(3000)
})

test('check box handling -uncheck',async({page})=>{
await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html") 
const checkpnt2 = page.locator('//input[@value="option-2"]')
await checkpnt2.click()
await checkpnt2.uncheck()
//it will click multilple time
await page.waitForTimeout(3000)
    })

