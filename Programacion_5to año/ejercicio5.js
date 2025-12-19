let V = [3, 8, 15, 22, 7, 9];
let buscar = Number(prompt("Ingrese número a buscar:"));
let pos = V.indexOf(buscar);

if (pos === -1) console.log("NO");
else console.log(`El número está en la posición: ${pos}`);
