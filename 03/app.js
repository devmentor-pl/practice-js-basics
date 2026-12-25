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

const resultGetSum = getSum(a, b, c);
console.log(resultGetSum);

const isEven = function (resultGetSum) {
    if (typeof resultGetSum !== 'number') {
        return null;
    }

    else if (resultGetSum % 2 === 0) {
        return true;
    }
    else {
        return false;
    }
}
const resultIsEven = isEven(resultGetSum);
console.log(resultIsEven);

function showInfo(resultGetSum, resultIsEven) {
    switch (resultIsEven) {
        case null:
            console.log('Podany argument ' + resultGetSum + ' nie jest liczbą');
            break;
        case true:
            console.log('Podany argument ' + resultGetSum + ' jest parzysty');
            break;
        case false:
            console.log('Podany argument ' + resultGetSum + ' jest nieparzysty');
            break
    }
}
showInfo(resultGetSum, resultIsEven);