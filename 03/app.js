const min = 1;
const max = 100;

const a = randomNumber(min, max);
const b = randomNumber(min, max);
const c = randomNumber(min, max);

const result = getSum(a, b, c);
const even = isEven(result);

showInfo(result, even)



function getSum(a, b, c){
    a = parseInt(a);
    b = parseInt(b);
    c = parseInt(c);

    const sorted = [a, b, c].sort((x, y) => y - x);

    return sorted[0] + sorted[1];
}

function isEven(num) {
    if (typeof num !== "number") {
        return null;
    }
    return num % 2 === 0;
}


function showInfo(value, flag) {
    switch (flag) {
        case null:
            console.log(`Podany argument ${value} nie jest liczbą`);
            break;
        case true:
            console.log(`Podany argument ${value} jest parzysty`);
            break;
        case false:
            console.log(`Podany argument ${value} jest nieparzysty`);
            break;
        default:
            console.log("Nieprawidłowa wartość drugiego parametru");
    }
}




function randomNumber(min, max) {
    return Math.round((Math.random() * (max - min)) + min);
}