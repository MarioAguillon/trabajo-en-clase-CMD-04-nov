console.log(Hola mundo)
// --- VALORES DE LA OPERACIÓN ---
const numero1 = 25;
const numero2 = 5;
const operacion = 'multiplicacion'; // Puedes cambiar a 'suma', 'resta', o 'division'
// ------------------------------

let resultado;

// Lógica de cálculo
if (operacion === 'suma') {
    resultado = numero1 + numero2;
} else if (operacion === 'resta') {
    resultado = numero1 - numero2;
} else if (operacion === 'multiplicacion') {
    resultado = numero1 * numero2;
} else if (operacion === 'division') {
    if (numero2 === 0) {
        resultado = 'Error: División por cero no permitida';
    } else {
        resultado = numero1 / numero2;
    }
} else {
    resultado = 'Error: Operación no válida';
}

// Imprimir el resultado en la consola
console.log(`\n**🔢 Operación a realizar:** ${numero1} ${operacion} ${numero2}`);
console.log(`**✅ Resultado:** ${resultado}\n`);
.Help