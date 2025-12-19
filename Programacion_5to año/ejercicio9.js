let N = 2;

let A = [
  [1, 2],
  [3, 4]
];

let B = [
  [5, 6],
  [7, 8]
];

let suma = [];

// recorrer filas
for (let i = 0; i < N; i++) {
    suma[i] = [];

    // recorrer columnas
    for (let j = 0; j < N; j++) {
        suma[i][j] = A[i][j] + B[i][j];
    }
}

console.log("Matriz suma:");
console.table(suma);
