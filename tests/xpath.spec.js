import{test,expect} from '@playwright/test'
//Absolute xpath:start from the route node(not recomended as it
//may break easily)
//relative xpath : start from any where in the DOM
//syntax : tagname[@attribute = 'value']
 /*syntax 
    //tagname[text()='value'*/

/*test('relative xpath',async({page})=>{
//tagname[@attribute = 'value']
const showmessage = page.locator('//button[@id="button-one"]')
const entervalue = page.locator('//input[@id="value-a"]')
const gettotal = page.locator('//button[@class="btn btn-primary"]')
const fffseleted = page.locator('//button[@type="button"]')
const sectall = page.locator('//input[@value="Select All"]')
})
*/

test('css-text',async({page})=>{
    const ssmessgae = page.locator('//button[text()="Show Message"]')
    const gettotal = page.locator('//button[text()="Get Total"]')
    const enmesg = page.locator('//label[text()="Enter Message"]')
    const selmesge = page.locator('//button[text()="Show Selected Value"]')
    const sssvale = page.locator('//h4[text()="Pateints Age Group"]')
})
/*test('relative xpath-contains',async({page})=>{
await page.goto()
//tagname[contains(@attribute,'value')]
const msg5 = page.locator("//input[contains(@id,'single-input-field')]")
const msg6 = page.locator('//button[contains(@id,"button-on")]')
const msg7 = page.locator('//button[contains(@id,"utton-two")]')
const msg17 = page.locator('//div[contains(@id,"message-one")]')
const msg18 = page.locator('//div[contains(@id,"message-two")]')
//tagname[contains(text(),'value')]
const msg8 = page.locator('//button[contains(text(),"Autoclosable danger")]')
const msg9 = page.locator('//button[contains(text(),"Normal warning")]')
const msg10 = page.locator('//button[contains(text(),"Autoclosable danger")]')
const msg19 = page.locator('//button[contains(text(),"Normal success")]')
const msg20 = page.locator('//button[contains(text(),"Normal info")]')
})*/
//tagname[starts-with(@attribute,'value')]
//tagname[starts-with(text(),'value')]
test('realtive-starts-with',async({page})=>{
const msg11 = page.locator('//input[starts-with(@placeholder,"Mess")]')
const msg12 = page.locator('//button[starts-with(@id,"button-two")]')
const msg13 = page.locator('//button[starts-with(text(),"Show")]')
const msg4 = page.locator('//button[starts-with(text(),"Get")]')
})
test('re-and and text',async({page})=>{
//tagname[@attribute='value' and @attribute='value']
const msg15 = page.locator('//button[@class="btn btn-primary" and @id="button-one"]')
const msg16 = page.locator('//input[@class="form-control" and @id="value-a"]')
//tagname[@attribute='value' and text()='value']
const msg17 = page.locator('//button[@id="button-one" and text()="Show Message"]')
const msg18 = page.locator('//button[@id="button-two" and text()="Get Total"]')
})
