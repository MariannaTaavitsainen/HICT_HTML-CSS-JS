let numero1= 0;
let numero2= 0;


    function laskeYhteen()
    { 
        numero1= parseFloat(document.getElementById("myInput1").value);
        numero2= parseFloat(document.getElementById("myInput2").value);
        document.getElementById("tulos").innerHTML = numero1 + numero2;
    }