let name = document.getElementById("name")
let unit = document.getElementById("unit")
let total = document.getElementById("total")
function btn1()
{
    let unit1=Number(unit.value)
    if (unit1<=100)
    {
        total.textContent = unit1*2
    }
    else if (unit1>100 && unit1<=200)
    {    
        let u=unit1-100
        total.textContent=(u*3)+(100*2)
    }
    else if(unit1>200)
    {
        let u=unit1-200
        total.textContent=(u*5)+(100*3)+(100*2)
    }
}