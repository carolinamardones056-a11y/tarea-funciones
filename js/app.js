window.alert("Adivina un número del 1 al 10 (tienes 3 oportunidades)");
numeroalazar = (Math.floor(Math.random()*10)+ 1);
let intentos = 3;
let lista = [];

function obtenernumero () {
    for (i=0; i<intentos;i++) {
        let numeroingresado =parseInt(prompt("Ingresa un número"));
    if (numeroingresado>10)  {
        window.alert("El número ingresado es mayor que 10. Por favor, ingresar número válido.");

    } else if (numeroingresado < 1) {
        window.alert ("El número ingresado es menor que 1. Por favor, ingresar número válido.")
    }
if (lista.includes(numeroingresado)) {
    window.alert ("Este número ya ha sido ingresado. Por favor, ingresa un número diferente.");
} else {
    lista.push(numeroingresado);
}
if (numeroalazar===numeroingresado){
    window.alert (`Felicidades, el número era: ${numeroingresado}`);
}
else if (numeroalazar !=numeroingresado){
   
        window.alert(`No has adivinado, intenta de nuevo `);

    
} 
}
    }
    

obtenernumero()


