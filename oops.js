let student=
{
    name:"sowmya",
    age: 45
}
console.log(student.name)
console.log(student.age)
//student -object
//name and age = properties
//sowmyaand 45 =property value
//{}= defines the object literal
//objectname.property name = to accees the property value inside the class

console.log("*****object literal with function*****")
/*
Normal syntax: 
methodname:function()
{

}
2. shorthand
methodname()
{
}*/
let employee=
{
    name:"david",
    display:function()
    {
        console.log("employee name is ",this.name)
    }

}
employee.display()

//calculator pgm
console.log("*****calculator with paramter")
let calculator={
    add: function(a,b)
    {
        return a+b
    },
    subtract:function(a,b)
    {
        return a-b
    },
    multiply:function(a,b)
    {
        return a*b
    }

}
console.log(calculator.add(5,5))
console.log(calculator.subtract(4-3))
console.log(calculator.multiply(7,7))

console.log("***short hand")
let person ={
    name: "Alan",
    age: 20,
    details()
    {
console.log("details are",this.name+"  ",+this.age)
    }
}
person.details()

console.log("****modify object properties***")
let student1=
{
    name: "Abhi",
    age : 30
}
console.log(student1.name)
console.log(student1.age)
//modify the object literal
student1.age=78
console.log(student1.age)
//addd a new property
student1.course="playwright"
console.log(student1)
//delete
delete student1.age
console.log(student1)

