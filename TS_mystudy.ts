let a:number[]=[1,2,3,4]
console.log(a)
let c:string[] = ["kannnan","achu"]
console.log(c)
console.log("***multiple values****")
let value :(string|number|boolean)[]=[1,2,3,"kannan","achu","true"]
console.log(value)
console.log("***push***")
let fruit1:string[]=["grapes","orange"]
fruit1.push("banana")
console.log(fruit1)
console.log("***pop***")
let fruit2:string[]=["banana","grapes","orange"]
fruit2.pop()
console.log(fruit2)
console.log("***unshift***")
let fruit3:string[]=["banana","grapes","orange"]
fruit3.unshift("watermelon")
console.log(fruit3)

let fruit4:string[]=["banana","grapes","orange"]
fruit4.shift()
console.log(fruit4)