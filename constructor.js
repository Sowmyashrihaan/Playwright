console.log("****Non -parameterizd consturctor")
class Student{
    constructor()
    {
        console.log("welcome to constructor")
    }
}
let st=new Student()

console.log("****parameterizd constructor")
class Person{
    constructor(name,age)
    {
this.name=name
this.age=age
    }
}
let per=new Person("Kannan",8)
console.log(per.name)
console.log(per.age)

console.log("Parameterized consructor and method")
class Employee
{
    constructor()
    {
        this.name="manu"
        this.age=34
    }
    show()
    {
        console.log(this.name,this.age)
    }
}
let emp=new Employee()
emp.show()

//constructor nte ullul method ne call cheyunathu
class Student1{
    constructor(name,age)
    {
        this.name=name
        this.age=age
        this.show() //calling method here
    }
    show()
    {
        console.log(this.name,this.age)
    }

}
let st1=new Student1("Meena,18")
