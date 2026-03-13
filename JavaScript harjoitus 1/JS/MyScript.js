function laskeYhteen()

{
    let YhteenlaskunTulos = 5+6;
    document.getElementById("Tulos1").innerHTML = YhteenlaskunTulos;
}

function piilota()
{
    document.getElementById("Tulos1").innerHTML = ""
}

function vahenna()
{
    let VahennyslaskunTulos = 5-6;
    document.getElementById("Tulos2").innerHTML = VahennyslaskunTulos;
}

function kerro()
{
    let KertolaskunTulos = 5*6;
    document.getElementById("Tulos3").innerHTML = KertolaskunTulos
}

function jaa()
{
    let Jakolaskuntulos = 5/6;
    Jakolaskuntulos = Jakolaskuntulos.toFixed(2);
    document.getElementById("Tulos4").innerHTML = Jakolaskuntulos
}