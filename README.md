
#  Operadores en JavaScript

Este repositorio contiene ejemplos prácticos y explicaciones detalladas sobre los **operadores en JavaScript**. Está diseñado para estudiantes y desarrolladores que desean comprender a fondo el uso de operadores en el lenguaje.

---

##  Contenido del Proyecto
- **Introducción a los operadores**
- **Tipos de operadores en JavaScript**
  - Aritméticos
  - Comparación
  - Lógicos
  - Asignación
  - Incremento y Decremento
  - Operador Ternario
- **Ejemplos prácticos**
- **Código listo para ejecutar**

---

##  ¿Qué son los Operadores en JavaScript?
Los **operadores** son símbolos que permiten realizar operaciones sobre valores y variables. Son fundamentales en la programación, ya que permiten manipular datos y controlar el flujo de ejecución.

---

##  Tipos de Operadores

### 1. **Operadores Aritméticos**
Se usan para realizar cálculos matemáticos.

| Operador | Descripción         | Ejemplo       |
|----------|----------------------|--------------|
| +        | Suma                | `5 + 3 // 8` |
| -        | Resta               | `5 - 3 // 2` |
| *        | Multiplicación      | `5 * 3 // 15`|
| /        | División            | `5 / 2 // 2.5`|
| %        | Módulo (resto)      | `5 % 2 // 1` |
| **       | Potencia            | `2 ** 3 // 8`|

### 2. **Operadores de Comparación**
Comparan dos valores y devuelven `true` o `false`.

| Operador | Descripción                | Ejemplo          |
|----------|----------------------------|------------------|
| ==       | Igualdad (sin tipo)       | `5 == "5" // true` |
| ===      | Igualdad estricta         | `5 === "5" // false` |
| !=       | Diferente                 | `5 != 3 // true` |
| !==      | Diferente estricto        | `5 !== "5" // true` |
| >, <     | Mayor que, menor que      | `5 > 3 // true` |
| >=, <=   | Mayor o igual, menor o igual | `5 >= 5 // true` |

### 3. **Operadores Lógicos**
Permiten evaluar múltiples condiciones.

| Operador | Descripción         | Ejemplo                       |
|----------|----------------------|------------------------------|
| &&       | AND (y lógico)      | `true && false // false`     |
| \|\|     | OR (o lógico)       | `true || false // true`      |
| !        | NOT (negación)      | `!true // false`             |

### 4. **Operadores de Asignación**
Asignan valores a variables.

| Operador | Ejemplo         | Equivalente   |
|----------|-----------------|---------------|
| =        | x = 5           | x = 5         |
| +=       | x += 3          | x = x + 3     |
| -=       | x -= 3          | x = x - 3     |
| *=       | x *= 3          | x = x * 3     |
| /=       | x /= 3          | x = x / 3     |

### 5. **Operadores de Incremento y Decremento**
Se usan para aumentar o disminuir el valor de una variable.

| Operador | Ejemplo    | Resultado |
|----------|-----------|-----------|
| ++       | x++       | Incrementa en 1 |
| --       | x--       | Decrementa en 1 |

### 6. **Operador Ternario**
Permite evaluar condiciones en una sola línea.

```javascript
let edad = 18;
let mensaje = (edad >= 18) ? "Eres mayor de edad" : "Eres menor de edad";
console.log(mensaje);
```

---

##  Ejecución del Proyecto

### 1. Clonar el repositorio
```bash
git clone https://github.com/TU-USUARIO/operadores-javascript.git
cd operadores-javascript
```

### 2. Ejecutar el archivo JS
```bash
node operadores_js_ejemplos.js
```

---

##  Archivos Incluidos
- **operadores_js_ejemplos.js** → Código con todos los ejemplos.
- **README.md** → Documentación completa del proyecto.

---

##  Autor
Desarrollado por **Jhosep** como parte de una práctica de exposición sobre **Operadores en JavaScript**.

---
