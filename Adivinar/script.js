let input = document.getElementById("input");
let botonAdivinar = document.getElementById("adivinarButton");
let Random;
let resultado = document.getElementById("resultado");
let contador = 0;
let divContadorNumero = document.getElementById("divContadorNumero");

Random = Math.floor(Math.random() * 8999) + 1000;

botonAdivinar.addEventListener("click", function(){
splitRandom = String(Random).split("");

if(splitRandom[0] == input.value[0])
{
    if(splitRandom[1] == input.value[1])
    {
        if(splitRandom[2] == input.value[2])
        {
            if(splitRandom[3] == input.value[3])
            {
                resultado.innerHTML = "Todos correctos";
                contador = contador + 1;
            }
            else
            {
                resultado.innerHTML = "3 dígitos correctos";
                contador = contador + 1;
            }
        }
        else
        {
            resultado.innerHTML = "2 dígitos correctos";
            contador = contador + 1;
        }
    }
    else
    {
        if(splitRandom[2] == input.value[2])
        {
            if(splitRandom[3] == input.value[3])
            {
                resultado.innerHTML = "3 dígitos correctos";
                contador = contador + 1;
            }
            else
            {
                resultado.innerHTML = "2 dígitos correctos";
                contador = contador + 1;
            }
        }
        else
        {
            if(splitRandom[3] == input.value[3])
            {
                resultado.innerHTML = "2 dígitos correctos";
                contador = contador + 1;
            }
            else
            {
                resultado.innerHTML = "1 dígito correcto";
                contador = contador + 1;
            }
        }
    }
}
else
{
    if(splitRandom[1] == input.value[1])
    {
        if(splitRandom[2] == input.value[2])
        {
            if(splitRandom[3] == input.value[3])
            {
                resultado.innerHTML = "3 dígitos correctos";
                contador = contador + 1;
            }
            else
            {
                resultado.innerHTML = "2 dígitos correctos";
                contador = contador + 1;
            }
        }
        else
        {
            if(splitRandom[3] == input.value[3])
            {
                resultado.innerHTML = "2 dígitos correctos";
                contador = contador + 1;
            }
            else
            {
                resultado.innerHTML = "1 dígito correcto";
                contador = contador + 1;
            }
        }
    }
    else
    {
        if(splitRandom[2] == input.value[2])
        {
            if(splitRandom[3] == input.value[3])
            {
                resultado.innerHTML = "2 dígitos correctos";
                contador = contador + 1;
            }
            else
            {
                resultado.innerHTML = "1 dígito correcto";
                contador = contador + 1;
            }
        }
        else
        {
            if(splitRandom[3] == input.value[3])
            {
                resultado.innerHTML = "1 dígito correcto";
                contador = contador + 1;
            }
            else
            {
                resultado.innerHTML = "No pegaste una";
                resultado.classList.toggle("brillo");
                contador = contador + 1;
            }
        }
    }
}
    divContadorNumero.innerHTML = contador;
})