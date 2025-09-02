
// ==============================================
//  Operadores en JavaScript - Ejemplos Prácticos
// Autor: Jhosep
// ==============================================

//  1. Operadores Aritméticos
console.log("=== Operadores Aritméticos ===");

let a = 12;
let b = 5;

console.log("Suma:", a + b);            // 17
console.log("Resta:", a - b);           // 7
console.log("Multiplicación:", a * b);  // 60
console.log("División:", a / b);        // 2.4
console.log("Módulo:", a % b);          // 2
console.log("Potencia:", a ** b);       // 248832

console.log("\n"); // Salto de línea

//  2. Operadores de Comparación
console.log("=== Operadores de Comparación ===");

let edad = 18;

console.log("edad == '18':", edad == "18");    // true
console.log("edad === 18:", edad === 18);      // true
console.log("edad > 21:", edad > 21);          // false
console.log("edad !== '18':", edad !== "18");  // true

console.log("\n");

//  3. Operadores Lógicos
console.log("=== Operadores Lógicos ===");

let tieneLicencia = true;

if (edad >= 18 && tieneLicencia) {
    console.log("Puedes conducir");
} else {
    console.log("No puedes conducir");
}

console.log("edad > 20 || tieneLicencia:", edad > 20 || tieneLicencia); // true
console.log("!tieneLicencia:", !tieneLicencia);                         // false

console.log("\n");

//  4. Ejemplo Integrado
console.log("=== Ejemplo Integrado ===");

let precio = 120;
let descuento = 20;
let usuarioRegistrado = true;

let precioFinal = (precio - descuento) > 100 && usuarioRegistrado ?
"Compra con descuento aplicada" :
"No aplica descuento";

console.log(precioFinal);
