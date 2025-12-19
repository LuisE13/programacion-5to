let empleados = [
    { nombre: "Juan", apellido: "Perez", sueldo: 1200000 },
    { nombre: "Ana", apellido: "Gomez", sueldo: 900000 },
    { nombre: "Lucas", apellido: "Martinez", sueldo: 1800000 },
    { nombre: "Sofia", apellido: "Lopez", sueldo: 2500000 },
    { nombre: "Pedro", apellido: "Fernandez", sueldo: 1400000 },
    { nombre: "Maria", apellido: "Ruiz", sueldo: 1600000 },
    { nombre: "Diego", apellido: "Sanchez", sueldo: 2000000 },
    { nombre: "Carla", apellido: "Torres", sueldo: 1300000 },
    { nombre: "Martin", apellido: "Diaz", sueldo: 1000000 },
    { nombre: "Laura", apellido: "Molina", sueldo: 2200000 }
];

let totalBonos = 0;
let totalDescuentos = 0;
let totalSueldos = 0;

let cantMenor1500 = 0;
let sumaMenor1500 = 0;

let cantMayorIgual1500 = 0;
let sumaMayorIgual1500 = 0;

// Array para mostrar la tabla final
let tablaEmpleados = [];

for (let i = 0; i < empleados.length; i++) {

    let emp = empleados[i];

    let porcentaje = 0;
    let monto = 0;
    let sueldoFinal = emp.sueldo;

    if (emp.sueldo < 1500000) {
        // Bono del 10%
        porcentaje = 10;
        monto = emp.sueldo * 0.10;
        sueldoFinal = emp.sueldo + monto;

        totalBonos += monto;

        cantMenor1500++;
        sumaMenor1500 += emp.sueldo;

    } else {
        // Descuento del 5%
        porcentaje = -5;
        monto = emp.sueldo * 0.05;
        sueldoFinal = emp.sueldo - monto;

        totalDescuentos += monto;

        cantMayorIgual1500++;
        sumaMayorIgual1500 += emp.sueldo;
    }

    totalSueldos += sueldoFinal;

    // Cargamos la fila para la tabla
    tablaEmpleados.push({
        Apellido: emp.apellido,
        Nombre: emp.nombre,
        Sueldo: "$" + emp.sueldo.toFixed(0),
        "Bono/Desc (%)": porcentaje + "%",
        "Bono/Desc ($)": "$" + monto.toFixed(0),
        "Sueldo a cobrar": "$" + sueldoFinal.toFixed(0)
    });
}

// MOSTRAR TABLA PRINCIPAL
console.table(tablaEmpleados);

// TABLA DE RESUMEN
let resumen = [
    { Concepto: "Total bonos entregados", Monto: "$" + totalBonos.toFixed(0) },
    { Concepto: "Total descuentos realizados", Monto: "$" + totalDescuentos.toFixed(0) },
    { Concepto: "Total sueldos a pagar", Monto: "$" + totalSueldos.toFixed(0) }
];

console.table(resumen);

// PROMEDIOS
let promedios = [];

if (cantMenor1500 > 0) {
    promedios.push({
        Grupo: "Sueldos < $1.500.000",
        Cantidad: cantMenor1500,
        Promedio: "$" + (sumaMenor1500 / cantMenor1500).toFixed(0)
    });
}

if (cantMayorIgual1500 > 0) {
    promedios.push({
        Grupo: "Sueldos ≥ $1.500.000",
        Cantidad: cantMayorIgual1500,
        Promedio: "$" + (sumaMayorIgual1500 / cantMayorIgual1500).toFixed(0)
    });
}

console.table(promedios);
