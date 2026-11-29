const a = '4.2';
const b = 9;

const typeA = typeof a;
const typeB = typeof b;

let sum = a + b;

if(sum > 20) {
  
} else {
  sum = parseFloat(a) + b;
  console.log(sum);
}

console.log(a, b);
console.log(typeA, typeB);