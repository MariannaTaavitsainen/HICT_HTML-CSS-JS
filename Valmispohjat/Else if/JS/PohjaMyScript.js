function tarkistaParillisuus()
{ 
    let numero= parseInt(document.getElementById("myInput").value);
    let jakojaannos = numero%2;
    if (jakojaannos == 0)
        {
            alert("Luku on parillinen" );
        }   
    else if  (jakojaannos != 0)
        {
            alert("Luku on pariton");   
        }
    else 
         {
        alert("Syöttämäsi arvo ei kelpaa"); 
        }
}