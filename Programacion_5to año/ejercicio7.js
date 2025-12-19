let alumnos = [
    {nombre:"Ana", apellido:"Gómez", n1:7, n2:8, n3:9},
    // agregar los 30 alumnos aquí...
];

// Calcular promedio y condición
alumnos.forEach(a => {
    a.promedio = (a.n1 + a.n2 + a.n3) / 3;
    a.condicion = a.promedio >= 7 ? "Aprobado" : "Desaprobado";
});

console.table(alumnos);

// b) Promedio aprobados
let aprob = alumnos.filter(a => a.condicion === "Aprobado");
let promAprob = aprob.reduce((s,a)=>s+a.promedio,0) / aprob.length;
console.log("Promedio aprobados:", promAprob);

// c) Promedio desaprobados
let des = alumnos.filter(a => a.condicion === "Desaprobado");
let promDesap = des.reduce((s,a)=>s+a.promedio,0) / des.length;
console.log("Promedio desaprobados:", promDesap);
