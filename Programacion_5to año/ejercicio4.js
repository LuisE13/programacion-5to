let num_aleatorio = Math.floor(Math.random() * 10) + 1;
let intentos = 0;
let n = 0

while (true) {
    let n = Number(prompt("Adivine el número (1-10):"));
    intentos++;
    if(n === num_aleatorio){

        alert("Acertaste, el numero era " + num_aleatorio + " y te tomo: " + intentos + " intentos");
        break;

    } else if (n > num_aleatorio){

        alert("mal, el numero es menor al ingresado")
        continue

    } else if (n < num_aleatorio){
        
        alert("mal, el numero es mayor al ingresado")
        continue

    }

    
}
