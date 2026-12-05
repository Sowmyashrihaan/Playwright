/* In typescript Accessmodifiers are used to control where a class property
or method can be accessed.
There are 3 main access modifiers 
1.public,private and protected.
Public
Public members can be accessed anytime.
Public is the default modifier.
private: Private members can be accessed only inside the same class.
Protected: It can be accessed 
- inside the parent class
- inside the class
console.log("******public*****")
class Student
{
    public name:string = "Somya"
    public display():void
    {
        console.log(this.name)
    }
}
let st = new Student()
console.log(st.name)
st.display()

class Bank
{
    private balance:number = 7000
    showbalance():void
    {
        console.log(this.balance)
    }
}
let bk = new Bank()
bk.showbalance()
console.log(bk.showbalance())//not possible since private
 
console.log("**Protected****")
class Animal
{
    protected name:string = "puppy"
    displayName():void
    {
        console.log(this.name)
    }
}
class Dog extends Animal
{
    showName():void
    {
        console.log(this.name)
    }
}
let dg = new Dog()
dg.showName()

//my practice

class Student 
{
    public name: string = "MMMMEEEEE"
    public display() : void
    {
        console.log(this.name)
    }
}
let st = new Student()
console.log(st.name)
st.display()

class Bank
{
    private balance: number = 7000
    public tstnum:number = 80000
    showbalance():number
    {
        console.log(this.balance)
        return 300
    }
}
let bk = new Bank()
bk.showbalance()
console.log(bk.tstnum)
console.log(bk.showbalance())*/
 
//protected
class Animal
{
    protected name:string = "puppy"
    displayName():void
    {
console.log(this.name)
    }
}
class Dog extends Animal
{
    showDisplay():void
    {
        //console.log(this.name)
let newName = this.name+ "shame"
console.log(newName)
    }
}
let dg = new Dog()
//dg.displayName()
dg.showDisplay()
//let an = new Animal()




