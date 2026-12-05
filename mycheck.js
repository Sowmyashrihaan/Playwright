/*class Animal
{
    sound()
    {
        console.log("Parent class animal")
    }
}

    class Dog extends Animal
    {
        sound()
        {   
            super.sound()
            console.log("Child class 1 Dog")
        }
    }
    class Cat extends Dog
    {
        sound()
        { 
            
            super.sound()
            console.log("Second child class Cat ")
        }

    }


let ca = new Cat()
ca.sound()
class Vehicle
{
    start()
    {
        console.log("Parent Class")
    }
}
class Car extends Vehicle
{
    start()
    {
        console.log("car starts with a key")
    }
}
class Bike extends Car
{
start()
{
    super.start()
    console.log("Bike starts with a button")
}
}
let bb = new Bike()
bb.start()
class Mobile
{
    call()
    {
        console.log("Mobile program Parent class")
    }
}
class Samsung extends Mobile
{
    call()
    {
        console.log("Samsung is calling")
    }
}
class iPhone extends Samsung
{
    call()
    {
        super.call()
        console.log("iPhone is calling")
    }
}
let ii = new iPhone()
ii.call()

class Employee
{
    calculateSalary()
    {
        console.log("Salary calculation")
    }
}
class Manager extends Employee
{
    calculateSalary()
    {
        console.log("Manager Salary 5000")
    }
}
class Developer extends Manager
{
    calculateSalary()
    {
        super.calculateSalary()
        console.log("Developer Salay : 6000")
    }
}
let dd = new Developer()
dd.calculateSalary()
class WashingMachine
{
    start()
    {
        this.fillwater()
        this.washClothes()
        console.log("Washing Compltere")
    }
    fillwater()
    {
        console.log("Water filling")
    }
    washClothes()
    {
        console.log("clothes washing")
    }
}
let bb = new WashingMachine()
bb.start()
//getter and setter
class Student
{
#name = "achu"
getName()
{
    return this.#name
}
}
let st = new Student()
console.log(st.getName())*/
class Animal
{
    showAge(age)
    {
        console.log("Age Parent Class", age)
    }
}
class Dog extends Animal
{
    showAge(age)
    {
        console.log("Dog First child class", age)
    }
}
class Cat extends Dog
{
    showAge(age)
    {
        console.log("Cat seecond child class", age)
    }
}
let cc = new Cat()
let dg = new Dog()
cc.showAge(5)
dg.showAge(6)


