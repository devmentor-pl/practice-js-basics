/* rozwiązanie z pętlą for */
const x = parseInt(prompt('Podaj liczbę!'));


for (let i = 1; i < 10; i++) {
  const result = x * i;
  console.log(`${x} * ${i} = ${result}`);
}

/* rozwiązanie z pętlą while  */
const a = parseInt(prompt('Wprowadź podstawę potęgi!'));
const n = parseInt(prompt('Wprowadź wykładnik potęgi!'));

if (isNaN(a) || isNaN(n)) {
  console.error('Wprowadzono nieodpowiedni format danych. Odśwież stronę i spróbuj jeszcze raz!');
} else {
  let j = 2;
  const powResult = Math.pow(a, n);

  let message = `${a}`

  if (n === 0) {
    message = `${a} do potęgi zerowej to zero!`;
  } else if (n === 1) {
    message = `${a} do potęgi 1 to ${a}!`;
  } else if (n === -1) {
    message = `${a} do potęgi 1 to -${a}!`;
  } else {
    while (j <= n) {
      const addon = ` * ${a}`
      message = `${message}${addon}`;

      j++
    };
    console.log(message + ' = ' + powResult);
  };
};