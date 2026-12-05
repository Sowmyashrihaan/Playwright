//array



/*let a=["apple","orange","guava"]
console.log(a)
//let arrayname = new [array elements]
let ff = new Array("Apple","orange","guava")
console.log(ff)
//homogeneous aray
let fr=[1,2,3,4]
console.log(fr)
//hetrogenous array
let ft = [1,2,"orange","apple","true"]
console.log(ft)
let a1 = ["kannan","achu","pradeep"]
a1.push("sowmya")
console.log(a1)
let a2 = ["kannan","achu","pradeep","sowmya"]
a2.pop()
console.log(a2)
console.log("***unshift****")
let a3 = ["kannan","achu","pradeep"]
a3.unshift("Sowmya")
console.log(a3)
console.log("***shift****")
let a4 = ["Sownya","kannan","achu","pradeep"]
a4.shift()
console.log(a4)
console.log("***includes****")
let a5 = ["kannan","achu","pradeep"]
//a5.includes("kannan")
//console.log(a5)
console.log(a5.includes("kannan"))
console.log("***indexof****")
let a6 = ["kannan","achu","pradeep"]
//a6.indexOf("achu")
//console.log(a6)
console.log(a6.indexOf("achu"))
console.log("***slice of****")
let a7 = ["kannan","achu","pradeep"]
let x = a7.slice(0,1)
console.log(x)
//console.log(a7.slice(1,2))
let fruit8=["apple","orange","banana","mango"]
let r=fruit8.slice(1,3)
console.log(r)
console.log("***splice****")
let a8 = ["kannan","achu","pradeep"]
a8.splice(0,2)
console.log(a8)
console.log("***splice add****")
let a9 = ["kannan","achu","pradeep"]
a9.splice(0,1,"sowmya")
console.log(a9)
console.log("***splice add multiple ellements****")
let a10 = ["kannan","achu"]
a10.splice(1,0,"Sowmya","pradeep")
console.log(a10)
console.log("***splice replace****")
let a11 = ["kannan","achu","pradeep"]
a11.splice(1,1,"sowmya")
console.log(a11)
console.log("***splice replace multiple ellements****")
let a12 = ["orange","apple","banana","guava"]
a12.splice(1,1,"watermelon","perakka")
console.log(a12)
try
{
    display()
}
catch(error)
{
    console.log(error .message)
}
try
{
    let a = 2+4
    console.log(a)
}
catch(error)
{
    console.log(error.message)
}
try
{
    let name = null
    console.log(name.length)
}
catch(error)
{
    console.log(error. message)
}
try
{
    console.log("try block")

}
catch(error)
{
    console.log("catch block")
}
finally
{
    console.log("finally block")
}*
try
{
    let name = null
    console.log(name.length)
}
catch(error)
{
    console.log(error.message)
}
finally
{
    console.log("handles exception")
}
try
{
    let age = 13
    if(age<18)
    {
    throw new Error("not eligible")
    }
    console.log("eligible")
}
catch(error)
{
    console.log(error.message)
}
try
{
    let num = 3
    if(num<0)
    {
        throw new Error("valid number")
    }
    console.log("not valid")
}
catch(error)
{
    console.log(error.message)
}
try
{
    let pswd = "abcd1"
    if(pswd.length<6)
    {
        throw new Error("not valid password")
    }
console.log("valid password")
}
catch(error)
{
    console.log(error.message)
}
try {
    let age = 13;

    if (age < 18) {
        throw new Error("Not eligible");
    }

    console.log("Eligible");
}
catch (error) {
    console.log(error.message);
}
finally {
    console.log("Finally block executed");
}
let student = 
{
    name:"Sowmya",
    age:23
    }
console.log(student.name)
console.log(student.age)
let employee=
{
name:"Sowmya",
age:29,
display:function()
{
console.log("name is", this.name)
console.log("age is", this.age)
}
}
employee.display()
let calculator=
{
    add: function(a,b)
    {
        return a+b
 },
 subtract: function(a,b)
 {
return a-b
 },
 multiply: function(a,b)
 {
    return a*b
 },
    
}
console.log(calculator.add(3,4))
console.log(calculator.subtract(10,4))
console.log(calculator.multiply(3,4))
let person = 
{
    name:"Sowmya",
    age:23,

details()
{
    console.log("name is:", this.name+"age is   ",+this.age)
}
}
person.details()
let student1=
{
    name: "Sowmya",
    age: 23
}
console.log(student1.name)
console.log(student1.age)
student1.course = "playwright"
console.log(student1.course)
student1.age=30
console.log(student1.age)
delete student1.age
console.log(student1)
//non parameterized constructor
class Student
{
    constructor()
    {
        console.log("name is sowmya")
    }
}
let st = new Student()
//using constructor print age and name
class Student1
{
    constructor(name,age)
    {
        this.name = name
        this.age = age
        console.log(name,age)
    }
}
let st1 = new Student1("kannan",12)
let st2 = new Student1("achu",8)
//parameterized consturctor and method
class Student3
{
    constructor()
    {
        this.name = "kannan"
        this.age = 12
    }
    show()
    {
        console.log(this.name,this.age)
    }
}
let st3 = new Student3()
st3.show()
class Student4
{
    constructor(name,age)
    {
        this.name = "meera"
        this.age = 12
        this.show()
    }
    show()
    {
        console.log(this.name,this.age)
    }
}
let st4 = new Student4()
class Parent
{
    hair()
    {
        console.log("nice hair")
    }
}
class Child extends Parent
{
    eyes()
    {
        console.log("beautiful eyes")
    }
}
let obj = new Child()
obj.eyes()
obj.hair() 
class Vehicle
{
    car()
    {
        console.log("my own car")
    }
}
class BMW extends Vehicle
{
    bike()
    {
        console.log("my bmw car")
    }
}
let ccc = new BMW()
ccc.bike()
ccc.car()
//using constructor
class person
{
constructor(name)
{
    this.name = "Sowmya"
}
displayname()
{
    console.log("name is :", this.name)
}
}
class Child extends person
{
    showname()
    {
        console.log("job is: software tester")
    }
}
let sh = new Child()
sh.showname()
sh.displayname()
//multilevel
class Animal
{
    bark()
    {
        console.log("barking")
    }
}
class Human extends Animal
{
    walk()
    {
        console.log("walking")
    }
}
class Kid extends Human
{
    cry()
    {
        console.log("crying")
    }
}
let kk = new Kid()
kk.bark()
kk.walk()
kk.cry()
class Tree
{
    constructor(name)
    {
        this.name = "Jasmine"
    }
    display()
    {
        console.log("name is :", this.name)
    }
}
class Branch extends Tree
{
    good()
    {
        console.log("So many branches ")
    }
}
class Flower extends Branch
{
    smell()
    {
        console.log("nice smell")
    }
}
let ss = new Flower()
ss.smell()
ss.good()
ss.display()
class Animal
{
    dog()
    {
        console.log("DOg is barking")
    }
}
class Fish extends Animal
{
    sea()
    {
       super.dog()
        console.log("l like fish")
         
    }
}
let ff = new Fish()
ff.sea()*/
class Person1
{

    constructor(name)
    {
        
        this.name = name
        this.course = course
    }
}
class Employee2 extends Person1
{
    constructor(name,course)
    {
        super(name)
        this.course = course

    }
    
    
}
let gg = new Employee2("Achu","PR")
console.log(gg.name)
console.log(gg.course)









