//parameterized method
console.log("***Check even or odd*****")
function oddEven(a)
{
if(a%2==0)
    console.log("even")
else{
    console.log("odd")
}
}
oddEven(10)
oddEven(9)

//Find largest number
console.log("FIND THE LARGEST NUMBERS FROM 2 VALUES")
    function largest(a,b)
    {
        if(a>b)
            console.log("A os greater")
        else
        {
            console.log("B is greater")
        }

    }
    largest(12,90)
    //Print student details
    console.log("PRINT STUDENT DETAILS")
    function student(name,course,marks)
    {
        console.log("Name is ", name)
        console.log("Course is ", course)
        console.log("Marks is ",marks)
    }
    student("Sowmya","Playwright",90)

    //Parameterized Method with Return
    console.log("Largest among 2 numbers")
    function large(c,d)

    {
        if(c>d)
        {
            return c
        }
        else{
            return d
        }
             

    }
    let num1=23
    let num2=40
    let result=large(num1,num2)
    console.log("largest number is " +result)

//Multiply 3 numbers
    console.log("multiply 3 numbers")
    function multiply(x,y,z)
    {
       return x*y*z
    }
let result1=multiply(2,3,4)
console.log("result is " +result1)