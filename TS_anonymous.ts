/*An anonymous function in Typescript is a function without a function name.
//its usually assigned to a vaiable.


console.log("****Anonymous function Non Parameterized****")
let show = function(): void
{
    console.log("Good morning anonymous")

}
show()

console.log("****Anonymous function Non Parameterized with return****")
let display = function():string
{
    return "good morning"
}
console.log(display())

console.log("****Anonymous parameterized****")
let add = function(a:number,b:number):void
{
    let sum:number = a+b;
    console.log("Sum" ,sum)
}
add(2,3)
console.log("****Anonymous parameterized with return****")
let add1 =function(p:number,q:number):number
{
    return p+q
}
let result:number = add1(1,2)
console.log(result)

//my practice
let show =  function (): void
{
    console.log("FFFFFFFFFFF")
    
}
show()
let display = function():string
{
    return "come on everybody"
}
console.log(display())

let add=function(a:number,b:number):void
{
    let sum = a+b
    console.log(sum)
}
add(2,4)*/

let add1 = function(a:number,b:number):number
{
    return a+b

}
let result:number = add1(1,2)
console.log(result)
