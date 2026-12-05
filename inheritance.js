//single inheritance
/*console.log("****SINGLE INHERTANCE1*****")
class Parent
{
    hair()
    {
        console.log("nice brown hair")
    }
    
}
class Child extends Parent
{
    eyes()
    {
        console.log("blue eyes")
    }
}
let obj=new Child()
obj.eyes()
obj.hair()

//2.vehicle pgm
console.log("****SINGLE INHERTANCE2*****")
class Vehicle
{
bike()
{
console.log(" Yamaha Blue colour Bike")
}
}
class Car extends Vehicle
{
    bmw()
    {
        console.log("white Maruti car")
    }
}
let ve=new Car()
ve.bike()
ve.bmw()
//using constructor in inheritance
console.log("****SINGLE INHERTANCE USING CONSTRUCTOR*****")
class Person
{
    constructor(name)
    {
        this.name=name
    }
    displayName()
    {
console.log("name is:", this.name)
    }
}
class Employee extends Person
{
displyJob()
{
    console.log("Job : Software Tester")
}
}
let emp=new Employee("Mathew")
emp.displayName()
emp.displyJob()

//multilevel
console.log("********Multilevel 1**********")
class Animal
{
    eat()
    {
        console.log("eating ")
    }
}
class Dog extends Animal
{
bark()
{
    console.log("Dog is barking")
}
}
class Puppy extends Dog
{
    play()
    {
        console.log("Playing")
    }
}
let py=new Puppy()
py.play()
py.bark()
py.eat()
console.log("********Multilevel 2**********")
class Tree
{
    branch()
    {
        console.log("green leave")
    }
}
class Flower extends Tree
{
    smell()
    {
        console.log("Nice smell")
    }
}
class Fruit extends Flower
{
    taste()
    {
        console.log("Healthy fruit")
    }
}
let ff=new Fruit()
ff.taste()
ff.smell()
ff.branch()

console.log("******Multilevel Inheritace using constructor*****")
class Person1
{
constructor(name)
{
   this.name=name
}
displayName1()
{
    console.log("name is" , this.name)
}

}
class  Employee1 extends Person1
{
emplyCode()
{
    console.log("code is 123")
}
}
class Job extends Employee1
{
    displayJob1()
    {
        console.log("Software test engineer")
    }
}
let jb=new Job("testing")
jb.displayJob1()
jb.emplyCode()
jb.displayName1()*/

console.log("******Hierarchical Inheritance****")
class College
{
    library()
    {
        console.log("Reading Book of Computers")
    }

}
class ComputerDept extends College
{
project()
{
    console.log("Practical knowlegde")
}
}
class MechanicalDept extends College
{
    equipment()
    {
        console.log("Equipment reserved")
    }

}
let ml=new MechanicalDept()
ml.equipment()
ml.library()
//hierarchicl inheritance pgm2:

class Animal1
{
    zoo()
    {
        console.log("zoo is the main attraction")
    }
}
class Dog1 extends Animal1
{
bark()
{
    console.log("DOgs are barking")
}
}
class Cat1 extends Animal1
{
    meow()
    {
        console.log("Cats are eating")
    }
}
let ca=new Cat1()
ca.meow()
ca.zoo()
let dg=new Dog1()
dg.bark()
//let z=new Animal1()
//z.zoo()



