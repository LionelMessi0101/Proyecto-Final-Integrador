let botonImg = document.getElementById("botonImg");
let mostrarMinerales = document.getElementById("mostrarMinerales");
let random;
let limite = 0;
let opacidad = 120;
let divTextoTotal = document.getElementById("divTextoTotal");
let divNumeroTotal = document.getElementById("divNumeroTotal");
let totalDiamantes = 0;

botonImg.addEventListener("click", function(){
    if(limite < 5)
    {
        random = Math.floor(Math.random() * 4) + 1;
        mostrarMinerales.innerHTML = random;
        console.log(random);
        limite = limite + 1;
        opacidad -= 20;
        botonImg.style.opacity = `${opacidad}%`
        totalDiamantes += random;
    }
    else
    {
        mostrarMinerales.innerHTML = "No se puede minar más, has llegado al limite";
        divTextoTotal.innerHTML = "El total de diamantes conseguidos es:";
        divNumeroTotal.innerHTML = totalDiamantes;
    }
    
})