/*class Student
{
    display()
    {
        console.log("welcome to class")
    }

}
let obj=new Student()
obj.display()*/


//class with properties
/*class Employee
{
empName="Amalu"
empAge=20
show()
    
    {
        console.log(this.empName,this.empAge)
    }

}

let emp1=new Employee()
emp1.show()

//constructor
class Student
{
    constructor()
    {
        console.log("welcome to new class and constructor")
    }

}
let st=new Student()
//Parameterized constructor

class Person
{
    constructor(name,age)
    {
        this.name=name
        this.age=age
    }
}
let pp=new Person("lal",89)
console.log(pp.name,pp.age)*/
//parameterized constructor and method
/*class Food
{
    constructor()
    {
        this.name="Rice and Fish curry"
        this.quantity=2
    }
    show()
    {
        console.log(this.name,this.quantity)
    }
}
let ff=new Food()
ff.show()
console.log("addd using non parameterized function")
function add()
{
    let a=20
    let b=30
    console.log(a+b)
}
add()
console.log("check even or odd")
function oe()
{
    let a=90
    let b=10
    console.log(a*b)
}
oe()
console.log("Square")
function square()
{
let a=5
console.log(a*a)
}
square()
console.log("non parameterized with return")
function getName()
{
    let name="Sowmya"
    return name
}
let re=getName()
console.log(re)
function greeting()
{
return "welcome"
}
let greet=greeting()
console.log(greet)
console.log("Add two numbers")
function add()
{
let a=20
let b=20
let sum=a+b
return sum
}
let result=add()
console.log(result)
//parameterized method
function show(name)
{
    console.log(name)
}
show("sowmyavattahur")
function odev(a)
{
if(a%2==0)

    console.log("even")

else
    console.log("odd")

}
odev(6)

function squares(a)
{
    squares=squares*squares
    return a*a
}
let res=squares(5)
console.log(res)*/
//constructor
/*class Person
{
constructor()
{
    this.name="john"
}
}
let per1 = new Person()
console.log(per1.name)
class Person2
{
    constructor()
    {
        this.name = "Maria"
        this.age = 23
    }
}
let per2 = new Person2()
console.log(per2.name)
console.log(per2.age)
//constructor with parameters
class Employee
{
    constructor(name)
    {
        this.name = "Amal"
    }
}
let emp1 = new Employee()
console.log(emp1.name)
class Employee1
{
    constructor(name,age)
    {
        this.name = "Divya"
        this.age = 23
    }
}
let emp2 = new Employee1()
console.log(emp2.name)
console.log(emp2.age)
//using method
class Tiles
{
    constructor(color,brand)
    {
        this.color = "red"
        this.brand = "bmw"
    }
    drive()
{
    console.log("the car is driving")
}
}

let tiles1 = new Tiles()
console.log(tiles1.brand)
console.log(tiles1.color)
tiles1.drive()
class BankAccount
{
    constructor(name,balance)
    {
        this.name = name
        this.balance = balance
       
        
    }
}
let ba = new BankAccount("jacob", 10000)
let ba2 = new BankAccount("Achu",20000)
console.log(ba.name)
console.log(ba.balance)
console.log(ba2.name)
console.log(ba2.balance)
class Parent
{
    hair()
    {
        console.log("Parent class hair")
    }
}
class Child extends Parent
{
    eyes()
    {
        console.log("Child class eyes")
    }
}
let obj = new Child()
obj.hair()
obj.eyes()
class Person1
{
    constructor(name,course)
    {
        this.name = name
        this.course = course
    }
    displayname()
    {
        console.log("name is " ,this.name)
        console.log("course is : ", this.course)

    }
}
class Person2 extends Person1
{
    job()
    {
        console.log("Job is ready")
    }
    
}
let p2 = new Person2("Achu", "javascript")
p2.displayname()
p2.job()
//encapsulation
class Student
{
#name = "playwright"

getName()
{
    return this.#name

}
}
let st = new Student()
console.log(st.getName())
class Person1
{
    #name

    constructor(name)
    {
        this.#name = name
    }
    getName()
    {
        return this.#name
    }
}

let pp = new Person1("ammalu")
console.log(pp.getName())
class Employee
{
    #name
    constructor(name)
    {
        this.#name = name
    }
    getName()
    {
        return this.#name
    }
    setName(newname)
    {
        this.#name = newname
    }
}
let ee = new Employee("Akka")
console.log(ee.getName())
ee.setName("Akkamma")
console.log(ee.getName())
class Student
{
    #name 
    #age
    constructor(name,age)
    {
        this.#name = name 
        this.#age = age 
    }
    getStudent1()
    {
        console.log("name is " ,this.#name )
        console.log("age is", this.#age   )
    }
    setStudent1(name , age)
    {
       this.#name = name
       this.#age = age
    }
}
let st = new Student("Sowmya", 89)
st.getStudent1()
st.setStudent1("SowmyaV" , 56)
st.getStudent1()*/
class BankAccount
{
    #balance = 0
    deposit(amount)
    {
        this.#balance += amount
    }
    withdraw(amount)
    {
        this.#balance -= amount
    }
    getBalance()
    {
        return this.#balance
    }
}
let bk = new BankAccount()

bk.deposit(100000)
console.log(bk.getBalance())

bk.withdraw(2000)

console.log(bk.getBalance())














