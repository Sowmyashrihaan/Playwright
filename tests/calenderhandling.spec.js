import{test,expect} from '@playwright/test'
test('calender validation',async({page})=>{
await page.goto("https://selenium.qabible.in/date-picker.php")
await page.locator('#single-input-field').click()
const targetyear = 1997
await expect(page.locator('.dropdown-menu')).toBeVisible()//how to take this ?not able to locate
const switchbtn = page.locator('.datepicker-switch:visible')
await switchbtn.click()
await switchbtn.click()
let attempt = 5
while(attempt--)
{
const decade = await switchbtn.innerText()//gets the text visible on the screen mine: waht is innertext
//decade = "2020-2029"
const startYear = parseInt(decade.split('-')[0].trim());
//decade.split('-')=["2020","2029"]
//[0]="  2020"
//.trim() = "2020"//avoid extra space from the begining and end
//ParseInt used to convert string to integer

//1997>=2020 &&
//1997>=2010
//1997>=2000
//1997>=1990&& 1997<=1990 +9
if(targetyear>=startYear && targetyear<= startYear+9)//what is 9 here
    {
        break;
    }
    await page.locator('.prev:visible').click()//wht is the use of this?
}
await page.locator('.year:visible').filter({hasText:1997}).click()
await page.locator('.month:visible').filter({hasText:"Jun"}).click()
await page.locator('.day:not(.old):not(.new)').filter({ hasText: /^8$/ }).click()
    await page.locator('#button-one').click()
    await page.waitForTimeout(2000)


})