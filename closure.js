function outer()
{
    let name = "Sowmya"
    function inner()
    {
        console.log(name)
    }
    return inner 
}
const x = outer()
x()

