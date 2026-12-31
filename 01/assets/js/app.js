const a = '4.2';
const b = 9;

console.log(a, b);

console.log(typeof a);
console.log(typeof b);

const addResult = parseFloat(a) + b;
console.log(addResult);

const minusResult = a - b;
console.log(minusResult);

const multiplyResult = a * b;
console.log(multiplyResult);

const divideResult = a / b;
console.log(divideResult);

const moduloResult = a % b;
console.log(moduloResult);

let valueAAdd = a;
valueAAdd++;
console.log(valueAAdd);

let valueBAdd = b;
valueBAdd++;
console.log(valueBAdd);

let valueAMinus = a;
valueAMinus--;
console.log(valueAMinus);

let valueBMinus = b;
valueBMinus--;
console.log(valueBMinus);

if (addResult > 20) {
    console.log('is bigger');
}
else if (addResult < 20){
    console.log('is smaller');
}
if (minusResult > 20) {
    console.log('is bigger');
}
else if (minusResult < 20){
    console.log('is smaller');
}
if (multiplyResult > 20) {
    console.log('is bigger');
}
else if (multiplyResult < 20) {
    console.log('is smaller');
}
if (divideResult > 20) {
    console.log('is bigger');
}
else if (divideResult < 20){
    console.log('is smaller');
}
if (moduloResult > 20) {
    console.log('is bigger');
}
else if (moduloResult < 20){
    console.log('is smaller');
}
if (valueAAdd > 20) {
    console.log('is bigger');
}
else if (valueAAdd < 20){
    console.log('is smaller');
}
if (valueBAdd > 20) {
    console.log('is bigger');
}
else if (valueBAdd < 20){
    console.log('is smaller');
}
if (valueAMinus > 20) {
    console.log('is bigger');
}
else if (valueAMinus < 20){
    console.log('is smaller');
}
if (valueBMinus > 20) {
    console.log('is bigger');
}
else if (valueBMinus < 20){
    console.log('is smaller');
}