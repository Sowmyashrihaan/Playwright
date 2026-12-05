import{test,expect} from '@playwright/test'

//Web Element
/*in playwright webelement is an element on a web page that 
we want to interact with,such as button,check box ,text box etc.
Q. How do u handle web elements in playwright?
ans:- 1. locator()->locate an element.
2. fill()->enter the text.
3. click()->to click a button.
4. textContent()->get text.
5. check()->to select a check box.

Web element declaration Syntax :
const webelementName = page.locator("value")

Locators:
1. general locators():
       css,xpath
2. special locators():
      getByRole(),getByText(),getByLabel(),getByPlaceholder()
      getByTestId(),getByAltTest(),getByTitle()

      cssselector : It is a way of identifying an html element using 
      its tag,id,class or attribute.
      In playwright, we commonly used css selector with page.locator() to locate elements 
      and perform actions such as fill(),click() and check()etc.*/
//https://selenium.qabible.in/simple-form-demo.php
//Syntax:
//id -#id
//class - .class
//tag and attribute - tagNaame[attribute = 'value']
test('locators-css-selector',async({page})=>{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
const message = page.locator('#single-input-field')
await message.fill('sowmya')
const showmessage = page.locator('#button-one')
await showmessage.click()
await page.waitForTimeout(3000)
})
test('css_id',async({page})=>{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    const message = page.locator('#single-input-field')
    const msg1 = page.locator('#value-a')
    const msg2 = page.locator('#value-b')
    const msg3 = page.locator('#button-two')
    const msg4 = page.locator('#button-first')
})
test('css-class',async({page})=>{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    const datepick = page.locator('.form-control')
    const datepicker = page.locator('.form-control datepicker')
const jsalert = page.locator('.btn btn-success')


})
test('css-tag',async({page})=>{
    //tagname and attribute = tagname[attribute = 'value']
   await page.goto("https://selenium.qabible.in/simple-form-demo.php")
const tag1 = page.locator('input[placeholder="Message"]')
const tag2 = page.locator('input[value="Select All"]')
const tag3 = page.locator('span[tabindex="-1"]')
const tag4 = page.locator('div[id="message-one"]')
const tag5 = page.locator('div[id="message-two"]')
})