import {test,expect} from '@playwright/test'
test ('url launching', async({browser})=>{
const context = await browser.newContext()
const page = await context.newPage()
await page.goto("https://www.flipkart.com/")
await page.waitForTimeout(3000)
})

test ('shortcut', async({page})=>{
await page.goto("https://www.flipkart.com/")

})

test('get page title',async({page})=>{

    await page.goto("https://www.flipkart.com/")
    const title = await page.title()
    console.log(title)
    await page.waitForTimeout(3000)
})

/test('get url fetching', async({page})=>{
     await page.goto("https://www.flipkart.com/")
     const url =  page.url()
     console.log(url)
     await page.waitForTimeout(3000)
})
