//==============Prompt================
//---------Ejercicio 2---------------------//
const prompt = require('prompt-sync')();
console.log("========Ejercicio 1===================")


let anoNacimiento = prompt("Ingrese su fecha de nacimiento: ")
let anoActual = prompt("Ingrese Año Actual")

let edad = anoActual - anoNacimiento

console.log("Tienes " +edad+ " de edad.")

//---------Ejercicio 2---------------------//
console.log("========Ejercicio 2===================")
const num1 = Number(prompt("Ingresa el primer número:"));
const num2 = Number(prompt("Ingresa el segundo número:"));
const suma = num1 + num2;
console.log("La suma es: " + suma);