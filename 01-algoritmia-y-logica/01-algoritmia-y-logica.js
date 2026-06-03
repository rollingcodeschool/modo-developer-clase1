//Conceptoos básicos de algoritmia y lógica de programación

// Algoritmo
// Un algoritmo es un conjunto de instrucciones o pasos que se siguen para resolver un problema o realizar una tarea específica. En este ejemplo, el algoritmo consiste en sumar dos números y mostrar el resultado.
let numero1 = 5;
let numero2 = 10;
let resultado = numero1 + numero2;
console.log("El resultado de la suma es: " + resultado);

// Variable
// Una variable es un espacio en la memoria que se utiliza para almacenar datos. En este ejemplo, se declara una variable llamada "nombre" y se le asigna el valor "Juan". Luego, se imprime el valor de la variable en la consola.
let nombre = "Juan";
console.log("El nombre es: " + nombre);

// Condicional If
// El condicional if se utiliza para ejecutar un bloque de código solo si se cumple una condición específica. En este ejemplo, se verifica si la variable "numero" es mayor que 10. Si la condición es verdadera, se imprimirá "El número es mayor que 10". Si la condición es falsa, no se ejecutará ningún código.

let numero = 15;
if (numero > 10) {
    console.log("El número es mayor que 10");
}

// If-else
// El condicional if-else se utiliza para ejecutar un bloque de código si se cumple una condición, y otro bloque de código si la condición no se cumple. En este ejemplo, se verifica si la variable "numero" es mayor que 10. Si la condición es verdadera, se imprimirá "El número es mayor que 10". Si la condición es falsa, se imprimirá "El número no es mayor que 10".
let numero2 = 5;
if (numero2 > 10) {
    console.log("El número es mayor que 10");
} else {
    console.log("El número no es mayor que 10");
}


// Ciclo for
// Este ciclo es muy usado para repetir un bloque de código un número específico de veces.
// En este ejemplo, el ciclo se ejecutará 5 veces, y en cada iteración se imprimirá "Ciclo FOR, iteración número: " seguido del número de iteración (controlFor).

for (let controlFor = 0; controlFor < 5; controlFor++) { 
    console.log("Ciclo FOR, iteración número: " + controlFor);
}


// Ciclo while
// Este ciclo se ejecuta mientras una condición sea verdadera. En este caso, el ciclo se ejecutará mientras la variable "controlWhile" sea menor que 5.
// En este ejemplo, el ciclo se ejecutará 5 veces, y en cada iteración se imprimirá "Ciclo WHILE, iteración número: " seguido del número de iteración (controlWhile). Después de cada iteración, se incrementa el valor de "controlWhile" en 1 para evitar un ciclo infinito.

let controlWhile = 0;
while (controlWhile < 5) {
    console.log("Ciclo WHILE, iteración número: " + controlWhile);
    controlWhile++;
}

// Ciclo do-while
// Este ciclo es similar al ciclo while, pero la diferencia es que el bloque de código dentro del do-while se ejecutará al menos una vez, incluso si la condición es falsa desde el principio.
// En este ejemplo, el ciclo se ejecutará 5 veces, y en cada iteración se imprimirá "Ciclo DO-WHILE, iteración número: " seguido del número de iteración (controlDoWhile). Después de cada iteración, se incrementa el valor de "controlDoWhile" en 1 para evitar un ciclo infinito.    

let controlDoWhile = 0;
do {
    console.log("Ciclo DO-WHILE, iteración número: " + controlDoWhile);
    controlDoWhile++;
} while (controlDoWhile < 5);


// Concepto importante que les mencione y vimos en los ejemplos
// Acumulador -> (carrito de compras, calculadora, etc.)
// Un acumulador es una variable que se utiliza para almacenar un valor que se va actualizando a medida que se realizan operaciones. En este ejemplo, se utiliza un acumulador para sumar los números del 1 al 5. El resultado final se muestra en la consola.
let acumulador = 0;
for (let i = 1; i <= 5; i++) {
    acumulador += i; // Esto es equivalente a acumulador = acumulador + i
}
console.log("El resultado de la suma es: " + acumulador);


////EJERCICIOS
// 1. Es mayor?
// Escribe un programa que compare 2 numeros. Si ambos números son iguales, el programa debe indicar que son iguales.

let numeroA = 10
let numeroB = 5

if (numeroA > numeroB) {
    console.log("El primer número es mayor.");
} else if (numeroB > numeroA) {
    console.log("El segundo número es mayor.");
} else {
    console.log("Ambos números son iguales.");
}

// 2. Es par o impar?
// Escribe un programa que determine si un número es par o impar.

for (let numero = 0; numero < 10; numero++) {
    if (numero % 2 === 0) {
        console.log("El número es par.");
    } else {
        console.log("El número es impar.");
    }
}

// 3. Tabla de multiplicar
// Escribe un programa que imprima la tabla de multiplicar del 1 al 10.
for (let i = 1; i <= 10; i++) {
    console.log("Tabla de multiplicar del " + i + ":");
    for (let j = 1; j <= 10; j++) {
        console.log(i + " x " + j + " = " + (i * j));
    }
}   