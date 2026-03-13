function etsiPienempi()
{ 
    let numero1= parseFloat(document.getElementById("myInput1").value);
    let numero2= parseFloat(document.getElementById("myInput2").value);

    if (numero1 < numero2)
        {
            alert(numero1 + " on pienempi" );
        }   
    else if (numero1 > numero2)
        {
            alert(numero2 + " on pienempi");   
        }
    else 
        {
            alert("Syöttämäsi arvo ei kelpaa");
        }
}

function etsiPienin()
{
    let numero21= parseFloat(document.getElementById("2input1").value);
    let numero22= parseFloat(document.getElementById("2input2").value);
    let numero23= parseFloat(document.getElementById("2input3").value);
    let numero24= parseFloat(document.getElementById("2input4").value);

    if (numero21<numero22 & numero21<numero23 & numero21<numero24)
    {
        alert (numero21 + " on pienin"); 
        /*document.getElementById("pienempiTulos").innerText = numero21 "on pienin";*/
    }

    else if (numero22<numero21 & numero22<numero23 & numero22<numero24)
    {
        alert (numero22 + " on pienin");
    }

    else if (numero23<numero21 & numero23<numero22 & numero23<numero24)
    {
        alert (numero23 + " on pienin");
    }

    else if (numero24<numero21 & numero24<numero22 & numero24<numero23)
    {
        alert (numero24 + " on pienin");
    }

    else 
    {
        alert ("Virhe");
    }

}


function etsiSuurin()
{
    let numero21= parseFloat(document.getElementById("2input1").value);
    let numero22= parseFloat(document.getElementById("2input2").value);
    let numero23= parseFloat(document.getElementById("2input3").value);
    let numero24= parseFloat(document.getElementById("2input4").value);

    if (numero21>numero22 & numero21>numero23 & numero21>numero24)
    {
        alert (numero21 + " on suurin");
    }

    else if (numero22>numero21 & numero22>numero23 & numero22>numero24)
    {
        alert (numero22 + " on suurin");
    }

    else if (numero23>numero21 & numero23>numero22 & numero23>numero24)
    {
        alert (numero23 + " on suurin");
    }

    else if (numero24>numero21 & numero24>numero22 & numero24>numero23)
    {
        alert (numero24 + " on suurin");
    }

    else 
    {
        alert ("Virhe");
    }
}