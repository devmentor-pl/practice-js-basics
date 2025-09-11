
/* rozwiązanie z pętlą for */
const x = prompt('Podaj numer');


for(i=1; i<10; i++){
    console.log(x + 'x' + i + '=' + i * x);
}

/* rozwiązanie z pętlą while  */

const a = parseInt(prompt('Podaj podstawe'));
const n = parseInt(prompt('Podaj wykładnik'));


if(isNaN(a) || isNaN(n) || n < 0 ){
    console.log('podaj poprawne liczby');
}else {
    let result = 1;
    let expression = "";
    let j = 0;
    
    while (j < n) {
        result *= a;
        expression += a;
        if (j < n - 1) {
            expression += " * ";
        }
        j++;
    }
    console.log(expression + " = " + result);
}

