function syotaSalasana()
 {
    let oikeaSalasana = "salasana123"; // Aseta oikea salasana tähän
    let syotettySalasana = "";
 
    while (syotettySalasana != oikeaSalasana)
    {
            syotettySalasana = prompt("Syötä salasana:");
            if (syotettySalasana == oikeaSalasana)
                    {
                        alert("Salasana oikein!");
                    }    
            else
                    {
                        alert("Väärä salasana, yritä uudestaan.");
                    }
    }
alert("Kiva, kiitos, oikea salasana!");
}

 

function arvaaLuku()
{
    let arvottuLuku = Math.floor(Math.random() * 10) + 1; // Arpoo luvun 1 ja 10 välillä
    let syotettyLuku = 0;
 
    while (syotettyLuku != arvottuLuku)
    {
            syotettyLuku = prompt("Arvoin luvun välillä 1 ja 10. Arvaa luku:");
            if (syotettyLuku == arvottuLuku)
            {
                alert("Oikein! Arvottu luku oli " + arvottuLuku);
            }
            else if (syotettyLuku < arvottuLuku)
            {
                alert("Väärin! Arvaa suurempi luku");
            }
            else if (syotettyLuku > arvottuLuku)
            {
                alert("Väärin! Arvaa pienempi luku");
            }
            else
            {
                alert("Arvaa luku 1 ja 10 välillä.");
            }
    }
}