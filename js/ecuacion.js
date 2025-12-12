function calcularecuacion (a, b, c){
    let dis = Math.pow(b, 2) - 4*a*c;

    if(dis>0) {
        let r1 = (-b + Math.sqrt(dis)) / (2*a);
        let r2 = (-b - Math.sqrt(dis)) / (2*a);
        console.log("La ecuación tiene dos resultados");
        console.log(`Resultado 1: ${r1}= + x1`);
        console.log(`Resultado 2: ${r2}= + x2`);
        window.alert("La ecuación tiene dos resultados");
        window.alert(`Resultado 1: ${r1}=+ x1`);
        window.alert(`Resultado 2: ${r2}=+ x2`);
        document.getElementById("Resultadoecuación").innerHTML =`La ecuación tiene dos resultados <br>
           Resultado 1: ${r1}= + x1 <br>
            Resultado 2: ${r2}=+ x2`;

    } else if (dis===0) {
        let r  = -b / (2*a);
        console.log(`La ecuación tiene un resultado real: /n
            ${r}= + x `);
            window.alert(`La ecuación tiene un resultado real:
            ${r}= + x `);
            document.getElementById("Resultadoecuación").innerHTML = `La ecuación tiene un resultado real: ${r}= + x `
        

    } else{console.log ("La ecuación no tiene soluciones reales.");
        window.alert("La ecuación no tiene soluciones reales.");
        document.getElementById("Resultadoecuación").innerHTML = "La ecuación no tiene soluciones reales.";

    } 
        
    
}

window.alert("A continuación debes ingresar tres valores para calcular la siguiente ecuación: b² - 4ac.");

let a = parseFloat(prompt("Ingrese el valor de a:"));
let b = parseFloat(prompt("Ingrese el valor de b:"));
let c = parseFloat(prompt("Ingrese el valor de c:"));

calcularecuacion(a, b, c)