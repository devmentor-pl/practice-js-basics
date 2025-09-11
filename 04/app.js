


function createArray(min, max) {
    const arr = [];
    for (let i = 0; i < 20; i++) {
        const random = Math.floor(Math.random() * (max - min + 1)) + min;
        arr.push(random);
    }
    return arr;
}


function getLargest(arr) {
    return arr
        .sort((a, b) => b - a)
        .slice(0, 10)        
}

function getAvg(arr) {
    const sum = arr.reduce((acc, num) => acc + num, 0);
    return sum / arr.length;
}


const arr = createArray(10, 200);
console.log( 'Tabela ', arr);

const largest = getLargest(arr);
console.log(largest);

const avg = getAvg(largest);
console.log("Średnia arytmetyczna ", avg);