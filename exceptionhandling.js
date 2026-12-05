/*console.log("tryand catch")
try
{
    display()

}
catch(errror)
{
    console.log(error.message)
}*/

/*try
{
    let a = 2+4
    console.log(a)
}
catch(error)
{
    console.log(error.message)
}

try
{
let name = null
console.log(name.length)
}
catch(error)
{
console.log(error.message)
}

try
{
    console.log("try block")
}
catch(error)
{
console.log(error.message)
}
finally
{
    console.log("finally block")
}

try
{
let name = null
console.log(name.length)
}
catch(error)
{
console.log(error.message)
}
finally
{
    console.log("finally block")
}
//not working above
try
{
    let number = 100
    console.log(number.toupperCase())

}
catch(error)
{
    console.log(error.message)
}
finally{
    console.log("always executes")
}
    
try
{
let age = 15
if(age<18)
{
    throw new Error("not eligible")
}
console.log("eligible")
}
catch(error)
{
    console.log(error.message)
}

try
{
    let number = 5
    if(number<0)
    {
        throw new Error("not valid")
    }
    console.log("valid number")
}
catch(error)
{
    console.log(error.message)
}*/

try 
{
    let password = "abcd1234"
if(password.length<6)
{
    throw new Error("password must contain atleast 6 characters")

}
console.log("password is valid")
}
catch
{
    console.log(error.message)
}