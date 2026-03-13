let vastattu1 = false
let vastattu2 = false
let vastattu3 = false
let vastattu4 = false
let vastattu5 = false
let pisteet = 0;

function paivitaPisteet()
{
    document.getElementById("pisteet").innerText = pisteet; 
}

function Kiinanmuuri()
{
    let oikeaVastaus1= "Kiinan muuri";
    let arvaus1 = document.getElementById("myInput1").value;

    if (vastattu1)
    {
        alert("Olet jo vastannut tähän kysymykseen.")
    }

    else

        if (arvaus1 == oikeaVastaus1)
        {
            pisteet ++;
            alert("Oikein! Ansaitsit pisteen!");
        }   
        else
        {
           alert("Oops, väärin.");   
        }

    vastattu1 = true
    paivitaPisteet();
}



function Colosseum()
{
    let oikeaVastaus2= "Colosseum";
    let arvaus2 = document.getElementById("myInput2").value;

    if (vastattu2)
        {
            alert("Olet jo vastannut tähän kysymykseen.")
        }
    
        else
    
            if (arvaus2 == oikeaVastaus2)
            {
                pisteet ++;
                alert("Oikein! Ansaitsit pisteen!");
            }   
            else
            {
               alert("Oops, väärin.");   
            }
    
    vastattu2 = true
    paivitaPisteet();
}

function TajMahal()
{
    let oikeaVastaus3= "Taj Mahal";
    let arvaus3 = document.getElementById("myInput3").value;

    if (vastattu3)
        {
            alert("Olet jo vastannut tähän kysymykseen.")
        }
    
        else
    
            if (arvaus3 == oikeaVastaus3)
            {
                pisteet ++;
                alert("Oikein! Ansaitsit pisteen!");
            }   
            else
            {
               alert("Oops, väärin.");   
            }
    
    vastattu3 = true
    paivitaPisteet();
}

function KristusPatsas()
{
    let oikeaVastaus4= "Kristus-patsas"
    let arvaus4 = document.getElementById("myInput4").value;
        
    if (vastattu4)
        {
            alert("Olet jo vastannut tähän kysymykseen.")
        }
    
        else
    
            if (arvaus4 == oikeaVastaus4)
            {
                pisteet ++;
                alert("Oikein! Ansaitsit pisteen!");
            }   
            else
            {
               alert("Oops, väärin.");   
            }
    
    vastattu4 = true
    paivitaPisteet();
}

function MachuPicchu()
{
    let oikeaVastaus5= "Machu Picchu"
    let arvaus5 = document.getElementById("myInput5").value;

    if (vastattu5)
        {
            alert("Olet jo vastannut tähän kysymykseen.")
        }
    
        else
    
            if (arvaus5 == oikeaVastaus5)
            {
                pisteet ++;
                alert("Oikein! Ansaitsit pisteen!");
            }   
            else
            {
               alert("Oops, väärin.");   
            }
    
    vastattu5 = true
    paivitaPisteet();
}
