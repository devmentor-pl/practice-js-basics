const a = '4.2';
const b = 9;

const y = parseFloat(a);

console.log('a = ' + typeof(a));
console.log('b = ' + typeof(b));
console.log('y = ' + typeof(y));

console.log(a, b);

const res1 = b + y;
const res2 = a - b;
const res3 = a * b;
const res4 = a / b;
const res5 = b % y;
let res6 = 1; res6++;
let res7 = 2; res7--;
const res8 = a + b;

console.log('konkatenacja: ' + res8);
console.log('Dodawanie: ' + res1);
console.log('Odejmowanie: ' + res2);
console.log('Mnożenie: ' + res3);
console.log('Dzielenie: ' + res4);
console.log('Reszta z dzielenia: ' + res5);
console.log('Inkrementacja: ' + res6);
console.log('Dekrementacja: ' + res7);


function checkResult(name, value) {
    if (value > 20) {
        console.log(name + value + ' jest większy od 20');
    } else {
        console.log(name + value +  ' jest mniejszy od 20');
    }
    
}

checkResult('Dodawanie', res1);
checkResult('Odejmowanie', res2);
checkResult('Mnożenie ', res3);
checkResult('Dzielenie', res4);
checkResult('Reszta z dzielenia', res5);