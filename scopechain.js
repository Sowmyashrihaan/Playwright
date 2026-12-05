let name = "Kannan"
function outer()
{
    let age = 20
    function inner()
    {
        let city = "Birmingham"
        console.log(name )
        console.log(age)
        console.log(city)
    }
    inner()

}
outer()
