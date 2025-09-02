
// Ejemplos de estructuras condicionales en JavaScript

// 1. IF simple
let edad = 20;
if (edad >= 18) {
    console.log("Eres mayor de edad");
}

// 2. IF - ELSE
let hora = 14;
if (hora < 12) {
    console.log("Buenos días");
} else {
    console.log("Buenas tardes");
}

// 3. IF - ELSE IF - ELSE
let nota = 15;
if (nota >= 18) {
    console.log("Excelente");
} else if (nota >= 14) {
    console.log("Aprobado");
} else {
    console.log("Desaprobado");
}

// 4. SWITCH
let dia = 3;
switch (dia) {
    case 1:
        console.log("Lunes");
        break;
    case 2:
        console.log("Martes");
        break;
    case 3:
        console.log("Miércoles");
        break;
    default:
        console.log("Día no válido");
}

// 5. Comparación entre IF y SWITCH para el mismo caso
let opcion = "A";

// Con IF
if (opcion === "A") {
    console.log("Elegiste A");
} else if (opcion === "B") {
    console.log("Elegiste B");
} else {
    console.log("Opción no válida");
}

// Con SWITCH
switch (opcion) {
    case "A":
        console.log("Elegiste A");
        break;
    case "B":
        console.log("Elegiste B");
        break;
    default:
        console.log("Opción no válida");
}
