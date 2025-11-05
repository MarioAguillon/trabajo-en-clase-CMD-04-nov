let numero = 5;
numero ++
console.log(numero)
numero --;
console.log(numero);
// Con arrays (muy útil)
let numeros = [1, 2, 3, 4, 5];
// Multiplicar cada número por 2
let dobles = numeros.map(n => n * 2);
console.log(dobles); // [2, 4, 6, 8, 10]
// Filtrar números pares
let pares = numeros.filter(n => n % 2 === 0);
console.log(pares); // [2, 4]
// Sumar todos los números
let suma = numeros.reduce((total, n) => total + n, 0);
console.log(suma); // 15

// Solo dos valores posibles
let esMayor = true;
let llueve = false;
console.log(esMayor); // true
console.log(typeof llueve);
let contador = 0;
while (contador < 3) {
console.log("Vuelta número: " + contador);
contador++; // ¡IMPORTANTE! Sin esto es infinito
}
// Salida esperada:
// Vuelta número: 0
// Vuelta número: 1
// Vuelta número: 2
// Contar del 1 al 5
for (let i = 1; i <= 5; i++) {
console.log("Número: " + i);
}
// Salida esperada:
// Número: 1
// Número: 2
// Número: 3
// Número: 4
// Número: 5
formulario.addEventListener("submit", function(evento)
{
evento.preventDefault(); // Evitar envío automático
let nombre =
document.getElementById("nombre").value;
alert("Hola, " + nombre + "!");
function calcularEdad(fechaNacimiento) {
let hoy = new Date();
let nacimiento = new Date(fechaNacimiento);
let edad = hoy.getFullYear() - nacimiento.getFullYear();
// Ajustar si no ha pasado el cumpleaños este año
let mesActual = hoy.getMonth();
let mesNacimiento = nacimiento.getMonth();
if (mesActual < mesNacimiento ||
(mesActual === mesNacimiento && hoy.getDate() < nacimiento.getDate())) {
edad--;
}
return edad;
}
console.log(calcularEdad("1990-05-15")); // Edad actual
// CSS definido previamente
/*
.activo { background-color: green; }
.oculto { display: none; }
.grande { font-size: 24px; }
*/
// Agregar clase
// Quitar clase
// Alternar clase (si existe la quita, si no la agrega)
let x = 5;
let y = "5";
// Comparación de valor (evitar)
console.log(x == y); // true
// Comparación estricta (recomendado)
console.log(x === y); // false
// Mayor y menor
console.log(x > 3); // true
console.log(x <= 10); // true
let persona = {
nombre: "Ana",
edad: 28,
profesion: "Doctora",
esActiva: true
};
console.log(persona.nombre); // "Ana"
console.log(persona["edad"]); // 28
// Fecha actual
let ahora = new Date();
console.log(ahora); // Fecha y hora completa
// Fecha específica
let navidad = new Date(2024, 11, 25); // Año, mes (0-11), día
let cumpleanos = new Date("2024-07-15");
// Partes de la fecha
console.log(ahora.getFullYear()); // 2024
console.log(ahora.getMonth()); // 0-11 (enero = 0)
console.log(ahora.getDate()); // Día del mes
console.log(ahora.getDay()); // Día semana (0=domingo)
formulario.addEventListener("submit", function(evento)
{
evento.preventDefault(); // Evitar envío automático
let nombre =
document.getElementById("nombre").value;
alert("Hola, " + nombre + "!");
// Click simple
boton.addEventListener("click", function() {
alert("¡Click!");
// Doble click
boton.addEventListener("dblclick", function() {
console.log("¡Doble click!");
// Mouse sobre el elemento
boton.addEventListener("mouseenter", function() {
boton.style.backgroundColor = "yellow";
// Tecla presionada
input.addEventListener("keydown", function(evento) {
console.log("Tecla presionada:", evento.key);
// Al escribir en el input
input.addEventListener("input", function() {
console.log("Valor actual:", input.value);