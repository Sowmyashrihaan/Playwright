import{test,expect} from '@playwright/test'

import {LoginPage} from '../pages/loginpage'
import validlogindata from '../tests/utils/testdata.json'

test('verify login with valid credentials',async ({page})=>{
    const loginpage=new LoginPage(page)
    const username1 = validlogindata.username
    const password1 = validlogindata.password
    await loginpage.openapplication()
    await loginpage.login(username1,password1)
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
})
