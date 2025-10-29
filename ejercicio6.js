//==============For================

const prompt = require("prompt-sync")();

//---------Ejercicio 1---------------------//
console.log("========Ejercicio 1 For ===================");

for (let i = 0; i < 11; i++) {
   console.log(i)
    
}

//---------Ejercicio 2---------------------//
console.log("========Ejercicio 2 For ===================");

let num = prompt("Ingrese un número: ");

for (let i = 0; i < 11; i++) {
    let resul_multi= i*num
   console.log(`${i} x ${num} = ${resul_multi} `)
    
}