import{test,expect} from '@playwright/test'
test('mouse event -right click',async ({page})=>{

    await page.goto('https://selenium.qabible.in/drag-drop.php')
    await page.locator('//span[text()="Draggable n°1"]').click({button:'right'})
await page.waitForTimeout(3000)
})

test('mouse event -mouse hover',async ({page})=>{
await page.goto('https://selenium.qabible.in/drag-drop.php')
await page.locator('#others').hover()
await page.waitForTimeout(3000)

}) 
test('mouse event -double click',async ({page})=>{
await page.goto('https://selenium.qabible.in/drag-drop.php')
await page.locator('//span[text()="Draggable n°1"]').dblclick()
await page.waitForTimeout(3000)

}) 
test('mouse event -drag drop',async ({page})=>{
await page.goto('https://selenium.qabible.in/drag-drop.php')
await page.locator('//span[text()="Draggable n°1"]').dragTo(page.locator('#mydropzone'))
await page.waitForTimeout(3000)
})