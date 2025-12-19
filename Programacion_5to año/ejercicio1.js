let capital = Number(prompt("Ingrese el capital a invertir:"));
let interes = Number(prompt("Ingrese el interés anual (%):"));
let años = Number(prompt("Ingrese la cantidad de años:"));

for (let año = 1; año <= años; año++) {

    capital = capital + (capital * interes / 100);

    alert("Año " + año + ": capital = $" + capital.toFixed(2));
}
