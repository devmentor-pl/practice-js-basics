const min = 1;
const max = 100;

const a = randomNumber(min, max);
const b = randomNumber(min, max);
const c = randomNumber(min, max);

console.log(a, b, c);






function randomNumber(min, max) {
    return Math.round((Math.random() * (max - min)) + min);

}

function getSum(a, b, c) {
    const resultA = parseInt(a);
    const resultB = parseInt(b);
    const resultC = parseInt(c);

    if (resultA <= resultB && resultA <= resultC) {
        return resultB + resultC;
    }
    else if (resultB <= resultA && resultB <= resultC) {
        return resultA + resultC;
    }
    else {
        return resultB + resultA;
    }
}