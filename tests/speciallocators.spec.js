/*Special locators in playwright are built in locator methods such as 
getByRole(),getByText(),getByLabel() and getByPlaceholder() that helps as locate elements using
user facing properties and accessibilty  information.They make automation script 
more readable and maintainable.
Speical locatos
getByRole()
getByText()
getByLabel()
getByPalceholder()
getByAltText()
getByTitle()
getByTestId()
*/

import{test,expect} from '@playwright/test'

test('getbyRole',async({page})=>{
/*getByRole is a special locator in PR used to locate a web element based 
on its acceessible role.
syntax : 
page.getByRole('Role')
page.getByRole('Role',{name:'acceessible name'})*/
const ssmesage = page.getByRole('button',{name:'Show Message'})
})
test('getByText',async({page})=>{
/*it is a special locator in pR used to locate an element based on the 
visible text displayed on the webpage.
syntax:
page.getByText('Text')*/
const gettotal = page.getByText('Get Total')
})
test('getByLabel',async({page})=>{
/*it is a special locator used to locate form elements such as 
input fields,check box and radio buttons using their associated label text
page.getByLabel('LabelByText')
*/
const entermesgae = page.getByLabel('Enter Message')

})
test('getByPlaceholder',async({page})=>{
/*it is a special locator in pR used to locate an input element using its placeholder value.
syntax: page.getbyplaceholder('placeholdervalue')
*/
const placeholder = page.getByPlaceholder('Message')

})
test('getByAltText',async({page})=>{
/*it is a special locator in PR used to locate an element using its Alt attribute
syntax :
page.getbyAltText('alt text')
*/
const alt = page.getByAltText('logo')

})
test('getBytitle',async({page})=>{
    /*It s a special locator in Pr used to locate an element using its title attribute.
    syntacx: page.getBytitle('titleattribute')
    eg : <button title="close'> show</button>*/
    const title = page.getByTitle('close')

})
test('getbytestid',async({page})=>{
/*it is used to locate an element using a testid
syntax : page.getByTestId('test-id')
eg : <button data-testid="login-button">Login</button>*/
const testid = page.getByTestId('login-button')

})