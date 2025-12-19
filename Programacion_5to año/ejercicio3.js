while (true) {
    let num = Number(prompt("Ingrese un número:"));
    if (num < 0) {
        console.log(`Ciclo finalizado por ingreso del número negativo, número ingresado: ${num}`);
        break;
    }
}
