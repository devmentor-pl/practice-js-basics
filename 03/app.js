const min = 1;
const max = 100;

const a = randomNumber(min, max);
const b = randomNumber(min, max);
const c = randomNumber(min, max);

console.log(a, b, c);

const isEven = function(number) {
    if(typeof number !== 'number' || Number.isNaN(number)) {
        return null;
    }

    if(number % 2 === 0) {
        return true;
    } else {
        return false;
    }
}

const sum = getSum(a, b, c);
const even = isEven(sum);

showInfo(sum, even);

function showInfo(value, text) {
    switch(text) {
        case null:
            console.log(`Podany argument ${value} nie jest liczbą`);
            break;
        case true:
            console.log(`Podany argument ${value} jest parzysty`);
            break;
        case false:
            console.log(`Podany argument ${value} jest nie parzysty`);
    }
}

function getSum(numA, numB, numC) {
    const a = Math.round(parseInt(numA));
    const b = Math.round(parseInt(numB));
    const c = Math.round(parseInt(numC));

    let smallest = numA;

    if(numB < smallest) {
        smallest = numB;
    }

    if(numC < smallest) {
        smallest = numC;
    }

    return numA + numB + numC - smallest;
}


function randomNumber(min, max) {
    return Math.round((Math.random() * (max - min)) + min);
}