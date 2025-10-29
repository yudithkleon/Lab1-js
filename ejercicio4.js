//=============Condicionales================
const prompt = require("prompt-sync")();

//---------Ejercicio 1---------------------//
console.log("========Ejercicio 1- If-ele===================");
let edad = prompt("Ingrese su edad: ");

if (edad >= 18) {
  console.log("Puedes entrar");
} else {
  console.log("NO puedes entrar");
}

//---------Ejercicio 2---------------------//
console.log("========Ejercicio 2===================");
let num = prompt("Ingrese un número: ");

if (num > 0) {
  console.log("Es Positivor");
} else {
  if (num == 0) {
    console.log("Es Cero");
  } else {
    console.log("Es Negativo");
  }
}
