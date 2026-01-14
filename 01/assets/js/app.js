const a = '4.2';
const b = 9;

console.log(a, b);

console.log("a:", typeof a);
console.log("b:", typeof b);

const operObj = {
  sum: parseInt(b) + parseInt(a),
  sub: parseInt(b) - parseInt(a),
  divd: parseInt(b) / parseInt(a),
  mult: parseInt(b) * parseInt(a),
  concat: String(a) + parseInt(b),
  modulo: parseInt(b) % parseInt(a)
};

for (const key in operObj) {
  if (operObj[key] > 20) {
    console.log(`Wartość ${key} jest większa od 20`);
  } else if (operObj[key] === 20) {
    console.log(`Wartość ${key} jest równa 20`)
  } else if (operObj[key] < 20) {
    console.log(`Wartość ${key} jest mniejsza niż 20`)
  } else if (typeof operObj[key] !== "number") {
    console.log(`Wartość ${key} nie jest ${typeof operObj[key]}`)
  }
};