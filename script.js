//Función tradicional para determinar par o impar
function esPar() {
    const number = parseInt(document.getElementById('evenNumber').value);
    const resultElem = document.getElementById('resultEven');
    if (isNaN(number)) {
        resultElem.innerHTML = "Por favor, ingrese un número válido.";
        return;
    }
    resultElem.innerHTML = (number % 2 === 0) ? "El número es par." : "El número es impar.";
}

//Función anónima para factorial
const calcularFactorialAnonima = function() {
    const number = parseInt(document.getElementById('factorialNumber').value);
    const resultElem = document.getElementById('resultFactorial');
    if (isNaN(number) || number < 0) {
        resultElem.innerHTML = "Por favor, ingrese un entero no negativo.";
        return;
    }
    let factorial = 1;
    for (let i = 1; i <= number; i++) {
        factorial *= i;
    }
    resultElem.innerHTML = `El factorial de ${number} es ${factorial}.`;
};

//Arrow function para cuadrado
const cuadradoArrow = n => n * n;
function calcularCuadradoArrow() {
    const num = parseFloat(document.getElementById('squareNumber').value);
    const resultElem = document.getElementById('resultSquareArrow');
    if (isNaN(num)) {
        resultElem.innerHTML = "Ingrese un número válido.";
        return;
    }
    resultElem.innerHTML = `El cuadrado de ${num} es ${cuadradoArrow(num)}.`;
}

//Comparación de tipos de funciones para el cuadrado
function cuadradoTradicional(n) {
    return n * n;
}
const cuadradoAnonimo = function(n) {
    return n * n;
};
function compararCuadrados() {
    const num = parseFloat(document.getElementById('compareNumber').value);
    const resultElem = document.getElementById('resultCompare');
    if (isNaN(num)) {
        resultElem.innerHTML = "Ingrese un número válido.";
        return;
    }
    resultElem.innerHTML =
        `Tradicional: ${cuadradoTradicional(num)}<br>` +
        `Anónima: ${cuadradoAnonimo(num)}<br>` +
        `Flecha: ${cuadradoArrow(num)}`;
}

//Combinación de funciones
function funcionTradicional(n) {
    const anon = function(x) {
        const flecha = y => y * y;
        const r = flecha(x);
        document.getElementById('resultCombo').innerHTML = `Resultado final: ${r}`;
        return r;
    };
    anon(n);
}
function iniciarCombinacion() {
    const num = parseFloat(document.getElementById('comboNumber').value);
    const resultElem = document.getElementById('resultCombo');
    if (isNaN(num)) {
        resultElem.innerHTML = "Ingrese un número válido.";
        return;
    }
    funcionTradicional(num);
}

//Reto integrador
//Determinar signo (tradicional)
function determinarSigno(n) {
    if (n > 0) return "positivo";
    if (n < 0) return "negativo";
    return "cero";
}

//Función anónima suma y resta
const sumaResta = function(a, b) {
    return {
        suma: a + b,
        resta: a - b
    };
};

//Multiplicacion con Arrow
const multiplicar = (a, b) => a * b;

//Función principal que llama a las otras funciones
function calcularTodo() {
    const a = parseFloat(document.getElementById('numA').value);
    const b = parseFloat(document.getElementById('numB').value);
    const output = document.getElementById('resultIntegrator');

    if (isNaN(a) || isNaN(b)) {
        output.innerHTML = "Ingrese ambos números válidos.";
        return;
    }

    const signoA = determinarSigno(a);
    const signoB = determinarSigno(b);
    const { suma, resta } = sumaResta(a, b);
    const prod = multiplicar(a, b);

    output.innerHTML =
        `Signo de ${a}: ${signoA}<br>` +
        `Signo de ${b}: ${signoB}<br>` +
        `Suma: ${suma}<br>` +
        `Resta: ${resta}<br>` +
        `Multiplicación: ${prod}`;
}