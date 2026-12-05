//math.js
//function add (a,b)//commom js anu ee pgm
{
    return a+b 
}
module.exports = add //export
test.js
const sum = require("./math.js")//commomn jsil import cheyunathu anu
console.log(add(2,4))

//ES Module
Math.js
export function add(a,b)
{
return a+b
}
test.js
//call cheyan import cheynm
import {  add} from "./math.js"
console.log(add(2,4))

//class il method oduthu module cheyuna pgm down
console.log("*************")
LoginPage.js
class LoginPage
{
    login(username,password)
    {
console.log(username)
console.log(password)
    }
    logOut()
    {
        console.log("logout")
    }
}
//common js il enagne anu
module.exports = LoginPage()
//ee class vere classingathu ee module acceess cheyyan
//ee loginpagin.js ne call cheyatndathu test .js il anu call cheyune
//call cheyunathu import anu athu commomn jsil require vechanu
test.js
const log = require("./LoginPage")
const lp = new LoginPage()
lp.login("admin","abc1234")
lp.logOut()

//ES module il engane anu
console.log("************")
LoginPage.js
class LoginPage
{
    login(username,password)
    {
        console.log(username)
         console.log(username)
        
    }
    logout()
    {
        console.log("logout")
    }
}
test.js
import{LoginPage}from "./LoginPage"
const log = require("./LoginPage")
const lp1 = new LoginPage()
lp.login("admin","abc1234")
lp.logOut()
