console.log("Non Parameterized arrow function")
const display =  () =>
{
    console.log("hello")
}
display()
console.log("Non Parameterized arrow function with return")

const show = () =>
{
    return "hi how r u"
}
console.log(show())

console.log("Parameterized arrowfunction")

const details = (name1) =>
{
    console.log("hello" , name1)
}
details("Sowmya")

const add = (a,b)=>
{
    return a+b
}
console.log(add(2,4))