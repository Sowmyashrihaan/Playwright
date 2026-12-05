/*function display()  //call back function
{
    console.log("Call back function first")
}
function show(callback)  
{
    console.log("Callback second statemnt")
    callback()
}
show(display)

console.log("second program")
console.log("***************")
function cook(callback)
{
    console.log("cooking chicken")
    callback()
}
function serve()
{
    console.log("food is ready to serve")
}
cook(serve)*/

console.log("third program")

function cook1(callback,food)
{ 
    this.food = food   //parameter mathram kodutal mathi
    console.log("cooking ", food)//ethu mathram koduthal mathi this venda
    callback()
}
function serve1()
{
    console.log("food is ready")
}
cook1(serve1,"chicken")


/*console.log("Addition callback program")
function add(callback,a,b)
{
//this.a = a 
//this.b = b 
let sum = a+b 
callback(sum)
}
function displayResult(sum)
{
console.log(sum)
}
add(displayResult,3,5)*/

/*function display1(callback)
{
    console.log("cooking started")
    callback()
}
function display2()
{
    console.log("Food is ready")
}
display1(display2)*/
function cook2(callback)
{
    console.log("cooking chicken")
    callback()
}
function serve2()
{
    console.log("food is ready")
}
cook2(serve2)
console.log("parameter passing")
console.log("****************")
function cook2(callback,food)
{
    
    console.log("cooking",food)
    callback()
}
function serve3()
{
    console.log("food is ready")
}
cook2(serve3, "Dosa")

