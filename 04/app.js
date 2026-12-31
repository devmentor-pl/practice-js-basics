const min = 10;
const max = 200;

function createArray(min, max) {
    const array = [];

    for (let i = 1; i <= 20; i++) {
        const randomNumber = Math.round((Math.random() * (max - min)) + min);
        array.push(randomNumber);
    }
    return array;
}
const numbers = createArray(min, max);
console.log(numbers);

function getLargest(numbers) {
    numbers.sort(function (a, b) {
        return b - a;
    });
    const result = numbers.slice(0, 10);
    return result;
}
const largest = getLargest(numbers);
console.log(largest);

function getAvg(largest) {
    if(largest.length === 0) {
        return null;
    }
    let sum = 0;
    largest.forEach(function (large) {
        sum += large;
    });
    const avgResult = sum / largest.length;
    return avgResult;
}
const avg = getAvg(largest);
console.log(avg);