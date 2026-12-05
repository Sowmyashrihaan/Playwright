class Car
{
start()
{
this.checkEngine()
console.log("Car started")
}
checkEngine()
{
console.log("checking engine")

}
}
let st=new Car()
st.start()

console.log("Abstraction Program")
console.log("******************")
class WashingMachine
{
    start()
    {
        this.fillwater()
        this.washClothes()
console.log("Washing Complete")
    }
    fillwater()
    {
        console.log("Filling Water")
    }
    washClothes()
    {
        console.log("Washing Clothes")
    }
}
let ws=new WashingMachine()
ws.start()

/*class Login
{

    loginUser(username,password)
    
this.validateUser(username,password)

    }
    
    {
if(username=="Admin&&password==")
    }
}
let log=new Login()
log.loginUser("Admin", "1234abc")*/

class BankAccount
{
    #balance = 0

    deposit(amount)
    {
        this.#balance = this.#balance + amount
        console.log("deposited" , amount)
    }
    withdraw(amount)
    {
        this.#balance = this.#balance - amount
        console.log("withdraw" , amount)

    }
    showBalance()
    {
        
        console.log("balance  : ", this.#balance)
    }
}
let account = new BankAccount()
account.deposit(5000)
account.withdraw(1500)
account.showBalance ()



