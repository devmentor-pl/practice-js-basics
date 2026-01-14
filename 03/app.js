const min = 1;
const max = 100;

const a = randomNumber(min, max);
const b = randomNumber(min, max);
const c = randomNumber(min, max);

console.log(a, b, c);


const isEven = function (int) {
    if (typeof int === 'number') {
        if (int % 2 === 0) {
            return true
        } else {
            return false
        }
    } else {
        return null
    }
};

function randomNumber(min, max) {
    return Math.round((Math.random() * (max - min)) + min);
};

function getSum(a, b, c) {
    const aP = parseInt(a);
    const bP = parseInt(b);
    const cP = parseInt(c);

    const min = Math.min(aP, bP, cP);
    return aP + bP + cP - min
};

function showInfo(x, y) {
    switch (y) {
        case null:
            console.log(`Podany argument ${x} nie jest liczbą`);
            break;
        case true:
            console.log(`Podany argument ${x} jest parzysty`);
            break;
        case false:
            console.log(`Podany argument ${x} jest nie parzysty`);
            break;
        default:
            console.error('Wprowadzono błędne parametry funkcji showInfo! Parametr "y" przyjmuje wartości: "null", "true" lub "false".')
    };
};


const sum = getSum(a, b, c);
const sumIsEven = isEven(sum);

showInfo(sum, sumIsEven);