const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Enter number: ', num => {
  let result = 1;
  for (let i = 1; i <= num; i++) result *= i;
  console.log(`Factorial is: ${result}`);
  readline.close();
});