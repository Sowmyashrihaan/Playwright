//method overriding
/*class Animal
{
    sound()
    {
        console.log("Animals make Sound :Parent class")
    }

}
class Dog extends Animal
{
sound()
{
    super.sound()
    console.log("Dog Barking:Child class")
}
}
let dd=new Dog()
dd.sound()*/



class Mobile 
{
    constructor(number)
    {
        
     this.number = number 
     
    }

    call()
    {
console.log("connecting to Network")  
    }
}
class Mobile1 extends Mobile
{
call()
{
    super.call()
console.log("calling ", +this.number)
}
}
let ca=new Mobile1(9897654334)
ca.call()

