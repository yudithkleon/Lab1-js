//==============Bucles================

const prompt = require("prompt-sync")();

//---------Ejercicio 1---------------------//
console.log("========Ejercicio 1 WHILE ===================");

let num = prompt("Ingrese un número: ");
let cont = 1;

while (cont <= num) {
  console.log(cont);
  cont++;
}

//---------Ejercicio 2---------------------//
console.log("========Ejercicio 2 WHILE ===================");
let pass = prompt("Ingrese su contraseña: ");

while (pass !== "1234") {
  console.log("Contraseña Incorrecta");
  pass = prompt("Ingrese su contraseña: ");
}

console.log("Contraseña correcta");