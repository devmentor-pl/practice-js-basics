const array = createArray(10, 200);
const top10 = getLargest(array);
console.log(getAvg(top10));




function createArray(min, max) {
  const array = [];

  for (let i = 0; i < 20; i++) {
    const randomNumber = Math.round((Math.random() * (max - min)) + min);
    array.push(randomNumber);
  };

  return array
};

function getLargest(array) {
  const newArray = array.sort((a, b) => b - a).slice(0, 10);
  return newArray
};

function getAvg(array) {
  const avg = array.reduce((inc, curr) => {
    return inc += curr
  }, 0) / array.length;

  return avg
};