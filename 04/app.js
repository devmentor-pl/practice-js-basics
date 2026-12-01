const min = 10;
const max = 200;
const arr = [];

const tenNumbers = showTenNumbers(min, max);
const avgFor = getAvgWithForEach(tenNumbers);
const avgRed = getAvgWithReduce(tenNumbers);

console.log(`10 największych liczby ${tenNumbers}`);
console.log(`Średnia z forEach:" ${avgFor}`);
console.log(`Średnia z reduce:" ${avgRed}`);

function showTenNumbers(min, max) {
  const num = randomNumber(min, max);
  const tenNumber = num.sort((a,b) => a - b).slice(-10);
  return tenNumber;
}

function getAvgWithForEach(num) {
  let sum = 0;
  num.forEach((el) => {
    sum += el;
  })
  const avg = num.length > 0 ? sum / num.length : 0;
  return avg;
}

function getAvgWithReduce(num) {
  if (num.length === 0) return 0;
  const avg = num.reduce((acc, cur) => {
    return acc + cur;
  }, 0);
  return avg / num.length;
}

function randomNumber(min, max) {
  for(let i=0; i<20; i++) {
    const random = Math.round(Math.random() * (max - min) + min);
    arr.push(random);
  }
  return arr;
}

