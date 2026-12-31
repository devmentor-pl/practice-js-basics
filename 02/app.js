
/* rozwiązanie z pętlą for */

const x = prompt('Podaj liczbę!');

if (x >= 1 && x <= 10) {

    for (let i = 1; i <= 10; i++) {
        console.log(x + ' x ' + i + ' = ' + i * x);
    }
}
else {
    console.log('Podaj poprawną wartość');
}
/* zastosowałem wartości od 1 do 10 bo mnie to raziło że nie ma tej dziesiątki :)*/


/* rozwiązanie z pętlą while  */

const a = prompt('Podaj podstawę potęgi');
const n = prompt('Podaj wykładnik potęgi');
let result = 1;
let i = 1;
let expression = '';

if (a > 0 && n > 0) {
    while (i <= n) {
        if (i < n) {
            expression += a + '*';
        } else { expression += a }
        result *= a;
        i++;
    }
    console.log(expression + '=' + result);
}
else {
    console.log('Podaj wartość większą niż 0');
}

