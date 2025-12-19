let cantidad = Number(prompt("¿Cuántos números va a ingresar?"));
let negativos = 0;

for (let i = 0; i < cantidad; i++) {
    
    let num = Number(prompt("Ingrese un número:"));
    
    if (num < 0){
        
        negativos++;

    }
}

alert("Cantidad de números negativos: "+ negativos);
