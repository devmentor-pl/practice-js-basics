const a = '4.2';
const b = 9;

const typeA = typeof a;
const typeB = typeof b;

let plus1 = a + b;
let plus2 = b + a;
let subtract = a - b;
let multiply = a * b;
let divide = a / b;
let power = a ** b;

if(plus1 > 20) {
  console.log('plus1 jest wieksze od 20');
} else if(plus1 < 20) {
  plus1 = Number(a) + b;
  console.log(`plus jest mniejsze od 20 = ${plus1}`);
} else {
  console.log('wynik jest równy')
}

if(plus2 > 20) {
  console.log('plus2 jest wieksze od 20 przed parse = ' + plus2);
  plus2 = b + parseFloat(a);
  console.log('plus2 jest wieksze od 20 po parse = ' + plus2);
} else if(plus2 < 20) {
  plus2 = b + parseFloat(a);
  console.log(`plus2 jest mniejsze od 20 = ${plus2}`);
} else {
  console.log('wynik jest równy');
}

if(subtract > 20) {
  console.log('wynik jest wiekszy od 20');
} else if(subtract < 20) {
  console.log(`subtract jest mniejszy od 20  = ${subtract}`);
} else {
  console.log('wynik jest równy');
}

if(multiply > 20) {
  console.log('multiply wynik jest wiekszy od 20 = ' + multiply.toFixed(2));
} else if(multiply < 20) {
  console.log(`multiply wynik jest mniejszy od 20 = ${multiply}`);
} else {
  console.log('wynik jest równy');
}

if(divide > 20) {
  console.log('wynik jest wiekszy od 20' + divide);
} else if(divide < 20) {
  console.log(`divide jest mniejszy od 20 = ${divide.toFixed(2)}`);
} else {
  console.log('wynik jest równy');
}

if(power > 20) {
  console.log('pow wynik jest wiekszy od 20');
} else if (power < 20) {
  console.log(`pow wynik jest mniejszy od 20 = ${power.toFixed(2)}`);
} else {
  console.log('wynik jest równy');
}

console.log(a, b);
console.log(typeA, typeB);