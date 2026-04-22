
let num1 = Number(prompt("Inserisci il primo numero"));
let num2 = Number(prompt("Inserisci il secondo numero"));


if (isNaN(num1) || isNaN(num2)) {
  console.log("Errore: devi inserire solo numeri validi.");
} else {

  
  let somma = num1 + num2;
  let sottrazione = num1 - num2;
  let moltiplicazione = num1 * num2;
  let divisione = num2 !== 0 ? num1 / num2 : "Impossibile (divisione per 0)";
  let potenza = num1 ** num2;

  
  console.log(`Con i numeri (${num1} e ${num2}):

   Somma: ${somma}
   Sottrazione: ${sottrazione}
   Moltiplicazione: ${moltiplicazione}
   Divisione: ${divisione}
   Potenza: ${potenza}`);
}