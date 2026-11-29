
/* rozwiązanie z pętlą for */
const x = parseInt(prompt('Podaj liczbę!'));
let sum = 0;

for(let i=0; i<=9; i++) {
  sum = x * i;
}

console.log(sum);

/* rozwiązanie z pętlą while  */
const a = parseInt(prompt('Podaj liczbę'));
const pow = parseInt(prompt('Podaj liczbę do potęgi n'));
let counter = 0;
let result = 1;

while(counter < pow) {
  result *= a;
  counter++;
}

console.log(result);