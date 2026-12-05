/*import{test,expect} from '@playwright/test'

import {LoginPage} from '../pages/loginpage'
import dataset from '../tests/utils/testdata2.json'
for(const data of dataset)
{

test(`verify login with valid credentials ${data.username}${data.password}`,async ({page})=>{
    const loginpage=new LoginPage(page)
    //const username1 = validlogindata.username
    //const password1 = validlogindata.password
    await loginpage.openapplication()
    await loginpage.login(data.username,data.password)
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
})
}
*/
