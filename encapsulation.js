/*class Student
{
    #name="Javascript"//private method(#)

    getName()//getter method
    {
        return this.#name
    }
}
let st=new Student()
console.log(st.getName())
//console.log(st.name) not possible

console.log("******Employee encapsulation****")
class Employee
{
#name
}
constructor(name)
{
    this.#name=name
}
getName()
{
    return this.#name
}

let emp=new Employee("Maria")
console.log(emp.getName())

console.log("getter setter")

class Person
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
    setName(newName)
    {
this.#name = newName
    }
}
let pr=new Person("John")
console.log(pr.getName())
pr.setName("Arjun")
console.log(pr.getName())*/


/*class Person1
{
    #name
    setName(name)
    {
        this.#name = name
    }
    getName()
    {
        return this.#name
    }
}
let p1=new Person1()
p1.setName("Sowmya")
console.log(p1.getName())

console.log("getter-setter")
console.log("**************")
class EmployeeSalary
{
    #salary
setName(salary)

{
    this.#salary = salary
}
getName()
{
    return this.#salary
}

}
let sa=new EmployeeSalary()
sa.setName(10000)
console.log(sa.getName())






