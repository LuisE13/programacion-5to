let ventas = [
    [10,20,15,8,7,12,14,22,25,30,18,10],
    [5,12,18,14,20,10,8,12,22,18,25,30],
    // ... añadir N sucursales
];

// a) Total compañía
let total = ventas.flat().reduce((a,b)=>a+b,0);
console.log("Total compañía:", total);

// b) Total por sucursal
ventas.forEach((fila,i)=>{
    console.log(`Sucursal ${i+1}: ${fila.reduce((a,b)=>a+b,0)}`);
});

// c) Sucursal que más vendió
let totalesSuc = ventas.map(f => f.reduce((a,b)=>a+b,0));
let mejor = totalesSuc.indexOf(Math.max(...totalesSuc));
console.log("Sucursal que más vendió:", mejor + 1);

// d) Mes que menos vendió la empresa
let meses = Array(12).fill(0);
ventas.forEach(fila => fila.forEach((v,i)=> meses[i]+=v));
let mesMenor = meses.indexOf(Math.min(...meses)) + 1;
console.log("Mes que menos vendió la compañía:", mesMenor);
