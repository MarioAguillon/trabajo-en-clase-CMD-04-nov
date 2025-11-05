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
//* switch*//


let diaDeSemana = 4;
let nombreDia;

switch (diaDeSemana){

    case 1:
         nombreDia = "Lunes";
         break;

    case 2 :
        nombreDia = "Martes";
        break;

    case 3 :
    nombreDia = "Miercoles";
    break;

    case 4 :
    nombreDia = "Jueves";
    break;

     case 5 :
    nombreDia = "viernes";
    break;

     case 6 :
    nombreDia = "Sabado";
    break;

    case 7 :
    nombreDia = "Domingo";
    break;

    default :

nombreDia = "dia es inválido:"

}

console.log("El día de la semana es:", nombreDia);
// Animales

let animales = ["Perro", "vaca", "Caballo", "Gato", "Gallina"];

for (let animal of animales) {
  console.log(`animal : ${animal}`);
}
let num1 = 5;
let num2 = 6;


console.log("division", num1 / num2);
let salon = 20;

if (salon >= 18){
    console.log("es mayor de edad");
}
else{
    console.log("es menor de edad");
}
/* let nombre = "Jose";
var nombre = "Luis";*/

const nombre = "Luis";

console.log(nombre);


console.log("multiplicacion", num1 * num2);
// for Estudiantes

let estudiantes = ["jose", "pedro", "luis", "steban", "johan"];

for (let estudiante of estudiantes) {
  console.log(`estudiante : ${estudiante}`);
}
// carros

let marca = ["Ford", "Honda", "Chevrolet", "Fiat", "Volkswagen"];

for(let carro of marca) {
    console.log(`carro : ${carro}`);
}
// Electrodomesticos

let electrodomesticos = ["aspiradora", "Nevecom", "airfrair", "procesador", "Horno"];

for (let electrico of electrodomesticos) {
    console.log(`electrico : ${electrico}`);
}

if (salon >= 18)
    {
    console.log("el cupo del salon es mayor a 18, debes buscar otro salon");
}
else{
    console.log("Bienvenido");
}
let temperatura = 20;

if (temperatura > 30) {

    console.log("hace calor:", temperatura);


}

    else if (temperatura < 20)
    {

    console.log("hace frio");
}else {
    console.log("clima agradable")
}


if (temperatura > 30) {

    console.log("hace calor:", temperatura);


}

    else if (temperatura < 20)
    {

    console.log("hace frio");
}else {
    console.log("clima agradable")
}

if (temperatura > 30) {

    console.log("hace calor:", temperatura);


}

    else if (temperatura < 20)
    {

    console.log("hace frio");
}else {
    console.log("clima agradable")
}

//  hervivoros


for(let i = 0; i < animales.length; i++)[
    console.log(animales[i])
]
let fruta = ["melón", "manzana", "piña", "papaya", "banano"];
for (let fruta2 of fruta){
    console.log(`fruta2 : ${fruta2}`);

}
// amigas

let novias = ["Andrea", "Lucia", "Paola", "Claudia", "Genny"];

while(novias.length > 0) {
    const novia = novias.shift();
    console.log(novia);
}
let VAR = 1; // 1. Asignas el valor

VAR--; // 2. Incrementas la variable. Ahora VAR es 2.

console.log(VAR); // Salida: 2
//Agrega un elemento al final de un arreglo usando el método push.

fruta.push("mango");
console.log(fruta);

console.log(fruta.length);

fruta.push("melón");
console.log(fruta);

console.log(fruta.length);

fruta.push("guanabana");
console.log(fruta);

console.log(fruta.length);

fruta.push("naranja");
console.log(fruta);

console.log(fruta.length)

fruta.push("mora");
console.log(fruta);

console.log(fruta.length);
// for


for (let i = 0; i < fruta.length; i ++) {
    console.log(fruta[i]);
}
//switch
let jugador = 3;
let nivel;

switch( jugador){
    case 1:
        nivel ="muy facil";
        break
    case 2:
        nivel ="facil";
        break
    case 3:
        nivel ="medio";
        break;
    case 4:
        nivel ="bueno";
        break;  
    case 5:
        nivel ="excelente";
        break;     
        default:
        nivel = "No juega"
}
console.log("El día de descanso es: " + nivel)
;
let materia;

switch( salon){
    case 1:
        materia ="Matematicas";
        break
    case 2:
        materia ="Inglés";
        break
    case 3:
        materia ="Religión";
        break
    case 4:
        materia ="Ciencias";
        break
    case 5:
        materia ="Sociales";
        break
        default:
        materia ="Sin clase"
}
console.log("Hora de la clase es: " + materia)
//switch

switch( jugador){
    case 1:
        nivel ="muy facil";
        break
    case 2:
        nivel ="facil";
        break
    case 3:
        nivel ="medio";
        break;
    case 4:
        nivel ="bueno";
        break;  
    case 5:
        nivel ="excelente";
        break;     
        default:
        nivel = "No juega"
}
console.log("El día de descanso es: " + nivel)
//switch
let parentesco = 5;
let familiar;

switch( parentesco){
    case 1:
        familiar ="Hermano";
        break
    case 2:
        familiar ="Hermana";
        break
    case 3:
        familiar ="tio";
        break;
    case 4:
        familiar ="tia";
        break;  
    case 5:
        familiar ="prima";
        break;     
        default:
        familiar = "primo"
}
console.log("No es familiar: " + familiar)
let k = 5;
while (k >= 1){
    console.log(k);
    k--;
}

fruta.push("kiwi");
console.log(fruta);

fruta.pop("pera");
console.log(fruta);

fruta.unshift("fresa");
console.log(fruta);

fruta.shift();
console.log(fruta);

console.log(fruta.length);

fruta.push("kiwi");
console.log(fruta);

fruta.pop("pera");
console.log(fruta);

fruta.unshift("fresa");
console.log(fruta);

fruta.shift();
console.log(fruta);

console.log(fruta.length);

fruta.push("kiwi");
console.log(fruta);

fruta.pop("pera");
console.log(fruta);

fruta.unshift("fresa");
console.log(fruta);

fruta.shift();
console.log(fruta);

let apellido = 'Perez';
let mensaje = 'Hola como estas';

console.log(nombre);
console.log(apellido);
console.log(mensaje);

let cedula = 79765637;

console.log(typeof cedula);
console.log(typeof nombre);
console.log(typeof apellido);
console.log(typeof mensaje);


console.log(mensaje);

console.log("suma", num1 + num2);
let VAR1 = true;
let VAR2 = true;

if (VAR1 &&VAR2===true){
    console.log("ambas verdaderas");

}
    else if (VAR1 || VAR2===true){
        console.log("una es verdadera");
}
    else {
        console.log("Ambas falsas");
} 

/*let VAR1 = true; 
let VAR2 = false; 

if (VAR1 &&VAR2===true){
    console.log ("Ambos son verdaderos");
}

else if (VAR1 || VAR2===true){
    console.log ("Al menos uno es verdadero");
}

else {
    console.log ("Ninguno es verdadero");
}*/

if (VAR1 &&VAR2===true){
    console.log ("Ambos son verdaderos");
}

else if (VAR1 || VAR2===true){
    console.log ("Al menos uno es verdadero");
}

else {
    console.log ("Ninguno es verdadero");
}

console.log(mensaje, num1 + num2)
console.log("la suma es", num1 + num2)

let resta = "resta"
console.log(resta, num1 - num2)
console.log("la resta es", num1 - num2)

let multiplicacion = "multiplicaicion"
console.log(multiplicacion, num1 * num2)
console.log("la multiplicacion es", num1 * num2)

let division = "division"
console.log(division, num1 / num2)
console.log("la división es", num1 / num2)
    if(temperatura > 30){
        console.log("Hace calor y es de ", temperatura, "grados centigrados");
    } else if(temperatura < 20){
        console.log("Hace frio y es de ", temperatura, "grados centigrados");
    } else {
        console.log("El clima es perfecto a los ", temperatura, "grados centigrados")
    }
let var1 = true;
let var2 = true;

if (var1 && var2 === true){
    console.log("Ambas son verdaderas");
} else if (var1 || var2 === true ) {
    console.log("los dos son verdaderos")
}else {
    console.log("Ninguno es verdadero")
}
let edad = 20;
console.log(mensaje)
console.log(mensaje)
console.log(jugador)
if (jugador >=9){
    console.log("Master");
}else {
    console.log("Principiante");
}
let hermanos = 2;
let familia = hermanos >= 3 ? "Equipo de futbol" : "Jugamos ping pong";
console.log(familia);

if (isNaN(numeroFinal) || numeroFinal <= 0) { // Verifica si la entrada es válida y positiva
    alert("Por favor, ingrese un número entero positivo válido."); // Muestra un error si es inválido
} else {
    console.log("Comenzando el conteo hasta " + numeroFinal + ":"); // Mensaje inicial en consola
    
    // El bucle for inicializa la variable i en 1, repite mientras i sea menor o igual al número final, e incrementa i en 1 en cada repetición.
    for (let i = 1; i <= numeroFinal; i++) { // Bucle para iterar desde 1 hasta el número final
        console.log(i); // Imprime el valor actual de i en la consola
    }
    
    console.log("Conteo finalizado."); // Mensaje de fin del conteo
let resultadoConversion; // Declara la variable para el resultado [cite: 63]

if (isNaN(temperatura)) { // Verifica si la temperatura es un número válido [cite: 63]
    alert("Por favor, ingrese una temperatura válida."); // Mensaje de error [cite: 63]
} else {
    if (tipoConversion === 'F') { // Condición para convertir a Fahrenheit (C a F) [cite: 63]
        resultadoConversion = (temperatura * 9 / 5) + 32; // Aplica la fórmula C a F [cite: 64]
        alert(temperatura + "°C es " + resultadoConversion.toFixed(2) + "°F"); // Muestra el resultado [cite: 64]
    } else if (tipoConversion === 'C') { // Condición para convertir a Celsius (F a C) [cite: 64]
        resultadoConversion = (temperatura - 32) * 5 / 9; // Aplica la fórmula F a C [cite: 64]
        alert(temperatura + "°F es " + resultadoConversion.toFixed(2) + "°C"); // Muestra el resultado [cite: 65]
    } else {
        alert("Tipo de conversión inválido. Por favor, ingrese F o C"); // Mensaje para opción no reconocida [cite: 65]
    }

if (isNaN(temperatura)) { // Verifica si la temperatura es un número válido [cite: 63]
    alert("Por favor, ingrese una temperatura válida."); // Mensaje de error [cite: 63]
} else {
    if (tipoConversion === 'F') { // Condición para convertir a Fahrenheit (C a F) [cite: 63]
        resultadoConversion = (temperatura * 9 / 5) + 32; // Aplica la fórmula C a F [cite: 64]
        alert(temperatura + "°C es " + resultadoConversion.toFixed(2) + "°F"); // Muestra el resultado [cite: 64]
    } else if (tipoConversion === 'C') { // Condición para convertir a Celsius (F a C) [cite: 64]
        resultadoConversion = (temperatura - 32) * 5 / 9; // Aplica la fórmula F a C [cite: 64]
        alert(temperatura + "°F es " + resultadoConversion.toFixed(2) + "°C"); // Muestra el resultado [cite: 65]
    } else {
        alert("Tipo de conversión inválido. Por favor, ingrese F o C"); // Mensaje para opción no reconocida [cite: 65]
    }
console.log("hola primer programa js")