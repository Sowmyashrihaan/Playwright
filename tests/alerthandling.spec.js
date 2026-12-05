import{test,expect} from '@playwright/test'
/* in pR alerts are handled using dialog event.
3 types r there
single - displays a messsaage with an "ok button"
confirm -displays a msg with "ok" and "cancel" buttons.
prompt - displays a msg with a text input field , Ok and cancel 
*/

test('single alert',async({page})=>{
await page.goto('https://selenium.qabible.in/javascript-alert.php')
page.on('dialog',async dialog=>
    {
 expect(dialog.message()).toBe('I am a Javascript alert box!')
   console.log(dialog.message())
    await dialog.accept()
    console.log(dialog.type())
})
await page.locator('//button[@onclick="jsAlert()"]').click()

})
/*page on is used to listen for events
//when an alert appears, run this function
'dialog( dialogevent) - used to detect or listen when an alert appear.
dialog(dialog object)- used to handle or ctrl the alerts.
page.on('dialog') - listens for an alert pop up.
dialog.accept - to click ok in single alert
dialog.meesage() - to get the pop up message.
dialog.dismiss() - in confirm alert - to click cancel
dialog.type() - to gets the dialog type
*/ 
test('confirm alert' , async ({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog',async dialog=>
        {

            expect(dialog.message()).toBe("Press a button!")
            await dialog.dismiss()
            console.log(dialog.message())
            console.log(dialog.type())
    })
await page.locator('//button[@onclick="jsConfirm()"]').click()
await expect(await page.locator('//p[@id="confirm-demo"]')).toHaveText("You pressed Cancel!")
//const msg = page.locator('#confirm-demo').textContent()
//console.log("You pressed Cancel!", msg)
await page.waitForTimeout(3000)
})

test('prompt alert',async({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog',async dialog=>{

        expect(dialog.message()).toBe('Please enter your name')
        await dialog.accept("Sowmya")
        console.log(dialog.message())
        console.log(dialog.type())
    })
    await page.locator('//button[@onclick="jsPrompt()"]').click()
    await page.waitForTimeout(5000)
})