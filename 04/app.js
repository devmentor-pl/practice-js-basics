const min = 1;
const max = 100;

function createArray(min, max) {
    const array = [];

    for (let i = 1; i <= 20; i++) {
        const randomNumber = Math.round((Math.random() * (max - min)) + min);
        array.push(randomNumber);
    }
    return array;
}
const numbers = createArray(min, max);
console.log(numbers)
