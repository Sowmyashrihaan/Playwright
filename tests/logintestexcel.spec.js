/*import{test,expect} from '@playwright/test'

import {LoginPage} from '../pages/loginpage'
import {getData} from '../tests/utils/excelread'

const credential = getData()
test('verify login with valid credentials',async ({page})=>{
for(const data of credential)
{
    const loginpage=new LoginPage(page)
    const username1 = validlogindata.username
    const password1 = validlogindata.password
    await loginpage.openapplication()
    await loginpage.login(data.username,data.password)
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
})
}
*/