let num = parseInt(prompt("Enter a number to generate its table:"));

function generateTable(num) {
  for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
  }
}

generateTable(num);
