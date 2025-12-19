let A = [5, 2, 9, 1, 7];
let B = [3, 8, 4, 6, 0];

let N = A.length;

// INSERTION SORT DESCENDENTE
function insertionSortDesc(vector) {

    for (let i = 1; i < vector.length; i++) {

        let actual = vector[i];
        let j = i - 1;

        while (j >= 0 && vector[j] < actual) {
            vector[j + 1] = vector[j];
            j--;
        }

        vector[j + 1] = actual;
    }
}
// INSERTION SORT ASCENDENTE
function insertionSortAsc(vector) {

    for (let i = 1; i < vector.length; i++) {

        let actual = vector[i];
        let j = i - 1;

        while (j >= 0 && vector[j] > actual) {
            vector[j + 1] = vector[j];
            j--;
        }

        vector[j + 1] = actual;
    }
}

// QUICKSORT DESCENDENTE
function quickSortDesc(vector) {

    if (vector.length <= 1) {
        return vector;
    }

    let pivote = vector[0];
    let mayores = [];
    let menores = [];

    for (let i = 1; i < vector.length; i++) {
        if (vector[i] > pivote) {
            mayores.push(vector[i]);
        } else {
            menores.push(vector[i]);
        }
    }

    return quickSortDesc(mayores)
        .concat(pivote)
        .concat(quickSortDesc(menores));
}
// QUICKSORT ASCENDENTE
function quickSortAsc(vector) {

    if (vector.length <= 1) {
        return vector;
    }

    let pivote = vector[0];
    let menores = [];
    let mayores = [];

    for (let i = 1; i < vector.length; i++) {
        if (vector[i] < pivote) {
            menores.push(vector[i]);
        } else {
            mayores.push(vector[i]);
        }
    }

    return quickSortAsc(menores)
        .concat(pivote)
        .concat(quickSortAsc(mayores));
}
// ORDENAMIENTOS
// Descendente
let A_desc_QS = quickSortDesc([...A]);
let B_desc_QS = quickSortDesc([...B]);

let A_desc_IS = [...A];
let B_desc_IS = [...B];
insertionSortDesc(A_desc_IS);
insertionSortDesc(B_desc_IS);

// Ascendente
let A_asc_QS = quickSortAsc([...A]);
let B_asc_QS = quickSortAsc([...B]);

let A_asc_IS = [...A];
let B_asc_IS = [...B];
insertionSortAsc(A_asc_IS);
insertionSortAsc(B_asc_IS);

// SUMA DE VECTORES A + B → C
let C = [];

for (let i = 0; i < N; i++) {
    C[i] = A[i] + B[i];
}

// MOSTRAR RESULTADOS
alert("Vector A original:", A);
alert("Vector B original:", B);

alert("A descendente QuickSort:", A_desc_QS);
alert("B descendente QuickSort:", B_desc_QS);

alert("A descendente InsertionSort:", A_desc_IS);
alert("B descendente InsertionSort:", B_desc_IS);

alert("A ascendente QuickSort:", A_asc_QS);
alert("B ascendente QuickSort:", B_asc_QS);

alert("A ascendente InsertionSort:", A_asc_IS);
alert("B ascendente InsertionSort:", B_asc_IS);

alert("Vector C (A + B):", C);
