//calls the parentmethod using super
/*class Animal
{
eat()
{
    console.log("eating")
}
}
class Dog extends Animal
{
bark()
{
    
    console.log("dogs are barking")
    super.eat()//invoke parent class.
}
}
let dg=new Dog()
dg.bark()
//dg.eat()

//same as above phm
class Vehicle
{
    bike()
    {
        console.log("parent class method printing")
    }
}
class Car extends Vehicle
{
    maruti()
    {
        super.bike()
        console.log("child class method printing ")
    }
}
let cc=new Car()
cc.maruti()*/

class Food
{
    food()
    {
        console.log("I like healthy foods")
    }
}
class Biriyani extends Food
{
    uppuma()
    {
        super.food()
        console.log("breaksfast ")
        
    }

}
let bb=new Biriyani()
bb.uppuma()

