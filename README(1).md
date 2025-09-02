# **Estructuras Condicionales en JavaScript**

Las **estructuras condicionales** permiten que un programa **tome decisiones** basadas en una condición.  
Si la condición es verdadera (**true**), se ejecuta un bloque de código; si es falsa (**false**), se ejecuta otro bloque o no se ejecuta nada.

---

## ✅ **Tipos de Estructuras Condicionales**

### **1. if**
Evalúa una condición y ejecuta el bloque si es **true**.

```javascript
let edad = 20;

if (edad >= 18) {
    console.log("Eres mayor de edad");
}
```
📌 **Explicación**: Si `edad` es 18 o más, muestra el mensaje.

---

### **2. if - else**
Permite ejecutar un bloque cuando la condición es **false**.

```javascript
let edad = 16;

if (edad >= 18) {
    console.log("Eres mayor de edad");
} else {
    console.log("Eres menor de edad");
}
```
📌 **Explicación**: Si la condición no se cumple, entra al bloque `else`.

---

### **3. if - else if - else**
Se usan varias condiciones para diferentes casos.

```javascript
let nota = 15;

if (nota >= 18) {
    console.log("Excelente");
} else if (nota >= 14) {
    console.log("Aprobado");
} else {
    console.log("Desaprobado");
}
```
📌 **Explicación**:  
- Si `nota >= 18` → **Excelente**  
- Si no, pero `nota >= 14` → **Aprobado**  
- Si no cumple ninguna → **Desaprobado**

---

### **4. switch**
Ideal cuando hay **muchos casos** a evaluar sobre una misma variable.

```javascript
let dia = "lunes";

switch (dia) {
    case "lunes":
        console.log("Inicio de semana");
        break;
    case "viernes":
        console.log("Casi fin de semana");
        break;
    default:
        console.log("Día cualquiera");
}
```
📌 **Explicación**:  
- Si `dia` es **lunes** → “Inicio de semana”  
- Si es **viernes** → “Casi fin de semana”  
- Si no coincide con ningún caso → “Día cualquiera”  

---

## ✅ **Comparación entre IF y SWITCH**

| Característica       | IF / ELSE                          | SWITCH                                    |
|----------------------|-----------------------------------|------------------------------------------|
| Complejidad         | Condiciones múltiples y complejas | Solo compara igualdad                  |
| Legibilidad         | Menos legible en muchos casos     | Más ordenado cuando hay muchas opciones |

---

## ✅ **Ejemplo Integrado**

```javascript
let opcion = 2;

if (opcion === 1) {
    console.log("Elegiste la opción 1");
} else {
    switch (opcion) {
        case 2:
            console.log("Elegiste la opción 2");
            break;
        default:
            console.log("Opción no válida");
    }
}
```

---

## ✅ **Conclusión**
- Las estructuras condicionales son esenciales para el flujo lógico.
- **if** es flexible y potente para múltiples condiciones.
- **switch** es ideal para muchas opciones sobre la misma variable.
- Practicar estos conceptos es clave para dominar la programación.
