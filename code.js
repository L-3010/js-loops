//1
let numbers=[];
for (let i=1;i<=10;i++){
    numbers.push(i);
}
console.log(numbers.join("-"));

///2
let j=0;
for (let i=0;i<=30;i++){
    j=j+i;
}
console.log(j)

///3
let evens=[];
for(i=0;i<=50;i++){
    if (i % 2===0){
        evens.push(i);
    }
}
console.log(evens.join(" "));

///4
let reverse=[];
for (let i=10;i>=0;i--){
    reverse.push(i);
}
console.log(reverse.join(" "));

///5
let letters="";
let size=5;
 for(i=0;i<size;i++){
    let rowChar = String.fromCharCode(65 + i);
    for(j=0;j<size;j++){
        if(j < size -1 -i){
            letters+="A ";
        }
        else{
            letters+=rowChar+" "  
            }
    }
    letters+="\n"
 }
console.log(letters)

///6
let nums="";
let s=5;
 for(i=0;i<s;i++){
    let currentRowNum = i + 1;
    for(j=0;j<s;j++){
        if(j < s -1 -i){
            nums+="1 ";
        }
        else{
            nums+=currentRowNum+" "  
            }
    }
    nums+="\n"
 }
console.log(nums)

///7

let pattern="";
let sz=5;
for(i=0;i<sz;i++){
    for(j=0;j<sz;j++){
        if(i===j){
            pattern +=(i+1)+" ";
        }
        else{
            pattern +=0+" ";
        }
    }
    pattern +="\n";
}
console.log(pattern)

///8

// let num=prompt("enter a number");
// num =Number(num);
// let res=1;
// for (i=0;i<=num;i++){
//  res*=i;
// }
// console.log(res);


// This only works in Node.js, not the browser console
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

///9
let n = 10; 
let a = 0;
let b = 1;
let sequence = "";

for (let i = 1; i <= n; i++) {
    sequence += a + " ";
    let nextTerm = a + b;
    a = b;
    b = nextTerm;
}

console.log(sequence.trim());

///10
let text = "Orange Coding School";
let count = text.toLowerCase().split('').filter(char => char === 'c').length;

console.log(("c repeated ")+count +(" times"));
///11


let siz = 5;

for (let i = 1; i <= siz; i++) {
    let row = "";    
    for (let j = 1; j <= siz; j++) {
        let result = i * j;
        row += `${i} * ${j} = ${result}\t`; 
    }
    
    console.log(row); 
}

///12
let num = 1;
let rows = 5;

for (let i = 1; i <= rows; i++) {
  let line = "";
  for (let j = 1; j <= i; j++) {
    line += num + " ";
    num++;
  }
  console.log(line.trim());
}

//13
let result = "";
for (let i = 1; i <= 100; i++) {
  if (i % 7 === 0) {
    result += i + " ";
  }
}
console.log(result.trim());

//14

let sum = 0;

for (let i = 1; i <= 100; i += 2) {
  sum += i;
}

console.log(sum);


//15

// for (let i = 1; i <= 10; i++) {
//   console.log((i * i)+(" "));
// }
let sq = ""; 
for (let i = 1; i <= 10; i++) 
    sq += i * i + " "; 
console.log(sq);

//16
for (let i = 1; i <= 30; i++) {
  if (i % 15 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

//17
for (let i = 1; i <= 5; i++) {
  let line = "";
  for (let j = 1; j <= i; j++) {
    line += "*";
  }
  console.log(line);
}

//18
for (let i = 5; i >= 1; i--) {
  let line = "";
  for (let j = 1; j <= i; j++) {
    line += "*";
  }
  console.log(line);
}

//19
for (let i = 1; i <= 5; i++) {
  let line = "";
  for (let j = 1; j <= i; j++) {
    line += j;
  }
  console.log(line);
}

//20
for (let i = 1; i <= 5; i++) {
  let line = "";
  for (let j = 1; j <= i; j++) {
    line += i;
  }
  console.log(line);
}

//21
// for (let n = 1; n <= 200; n++) {
//   let sum = 0;
//   let temp = n;

//   // compute digit sum
//   while (temp > 0) {
//     sum += temp % 10;
//     temp = Math.floor(temp / 10);
//   }

//   if (sum === 5) {
//     console.log(n);
//   }
// }

//22
for (let i = 1; i <= 100; i++) {
  const s = String(i);
  if (s.length === 1) continue; 

  const first = Number(s[0]);
  const last  = Number(s[s.length - 1]);

  if (first > last) {
    console.log(i);
  }
}

//23
for (let i = 11; i < 100; i += 11) {
  console.log(i);
}

//24
for (let n = 1; n <= 300; n++) {
  let temp = n;
  let product = 1;
  let hasZeroDigit = false;

  while (temp > 0) {
    const digit = temp % 10;
    if (digit === 0) {        
      hasZeroDigit = true;
      break;
    }
    product *= digit;
    temp = Math.floor(temp / 10);
  }

  if (!hasZeroDigit && n % product === 0) {
    console.log(n);
  }
}

//25
for (let n = 1; n <= 100; n++) {
  const digits = n.toString().split("").map(Number);
  const sum = digits.reduce((a, b) => a + b, 0);
  const product = digits.reduce((a, b) => a * b, 1);

  if (sum === product) {
    console.log(n);
  }
}

//26
for (let n = 1; n <= 500; n++) {
  if (n % 3 === 0) {
    console.log(n);
  }
}

//27

for (let n = 10; n <= 200; n++) {
    const str = String(n);
    
    if (str.length === 2) {
        const d1 = Number(str[0]); 
        const d2 = Number(str[1]); 
        
        if (d2 - d1 === 2) {
            console.log(n);
        }
    }
    else if (str.length === 3) {
        const d1 = Number(str[0]);
        const d2 = Number(str[1]);
        const d3 = Number(str[2]);

        if (d2 - d1 === 2 || d3 - d2 === 2) {
            console.log(n);
        }
    }
}
//28
for (let n = 10; n <= 500; n++) {
    let str = String(n);
    let isPerfectStep = true;

    for (let i = 0; i < str.length - 1; i++) {
        let current = Number(str[i]);
        let next = Number(str[i+1]);

        if (next !== current + 1) {
            isPerfectStep = false;
            break;
        }
    }

    if (isPerfectStep) {
        console.log(n);
    }
}
//29
for (let n = 10; n <= 500; n++) {
    let str = String(n);
    let isPerfectDescending = true;

    for (let i = 0; i < str.length - 1; i++) {
        let current = Number(str[i]);
        let next = Number(str[i + 1]);

        if (next !== current - 1) {
            isPerfectDescending = false;
            break;
        }
    }

    if (isPerfectDescending) {
        console.log(n);
    }
}
//30
for (let n = 10; n <= 500; n++) {
    let str = String(n);
    let isPerfectStep = true;

    for (let i = 0; i < str.length - 1; i++) {
        let current = Number(str[i]);
        let next = Number(str[i+1]);

        if (next !== current + 1) {
            isPerfectStep = false;
            break;
        }
    }

    if (isPerfectStep) {
        console.log(n);
    }
}

//31
for (let i = 1; i <= 200; i++) {
  let n = i;
  let sum = 0;

  while (n > 0) {
    sum += n % 10;      
    n = Math.floor(n / 10);
  }

  if (sum > 10) {
    console.log(i);
  }
}

//32

function isPrime(num) {
    if (num <= 1) return false; 
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

console.log("Numbers (1-500) whose digit sum is prime:");

for (let n = 1; n <= 500; n++) {
    let str = String(n);
    let sum = 0;

    for (let char of str) {
        sum += Number(char);
    }
    if (isPrime(sum)) {
        process.stdout.write(n + " "); 
    }
}

//33
for (let n = 1; n <= 300; n++) {
  const digits = n.toString().split('').map(Number);
  const counts = {};

  for (const d of digits) {
    counts[d] = (counts[d] || 0) + 1;
  }

  const values = Object.values(counts);
  const hasExactlyTwoSame = values.includes(2) && values.every(v => v <= 2);

  if (hasExactlyTwoSame) {
    console.log(n);
  }
}

//34
for (let n = 1; n <= 200; n++) {
  const reversed = Number(String(n).split('').reverse().join(''));
  if (reversed > n) {
    console.log(n);
  }
}

//35
for (let n = 1; n <= 500; n++) {
  let product = 1;
  let temp = n;
  while (temp > 0) {
    let digit = temp % 10;
    product *= digit;
    temp = Math.floor(temp / 10);
  }

  if (product % 5 === 0) {
    console.log(n);
  }
}

//36
for (let n = 1; n <= 300; n++) {
  const digits = n.toString().split('').map(Number);
  const sum = digits.reduce((a, b) => a + b, 0);
  const count = digits.length;

  if (sum === count * 5) {
    console.log(n);
  }
}

//37
for (let n = 1; n <= 500; n++) {
  // reverse the number
  let original = n;
  let rev = 0;
  while (original > 0) {
    rev = rev * 10 + (original % 10);
    original = Math.floor(original / 10);
  }

  // check if reversed number is even
  if (rev % 2 === 0) {
    console.log(n);
  }
}

//38
for (let n = 10; n <= 300; n++) {
    let str = String(n);
    
    let firstDigit = Number(str[0]);
    let lastDigit = Number(str[str.length - 1]);

    if (lastDigit * lastDigit === firstDigit) {
        console.log(n);
    }
}
//39

let results = [];

for (let n = 1; n <= 500; n++) {
    let str = String(n);
    let count = str.length; 
    let sum = 0;

    for (let char of str) {
        sum += Number(char);
    }

    if (sum % count === 0) {
        results.push(n);
    }
}

console.log(results.join(", "));

//40

for (let n = 1; n <= 1000; n++) {
    let str = String(n);
    let sum = 0;

    for (let char of str) {
        sum += Number(char);
    }
    if (sum === 15) {
        console.log(n);
    }
}

//41

for (let n = 1; n <= 1000; n++) {
  let digits = n.toString().split("").map(Number);
  let sum = digits.reduce((a, b) => a + b, 0);
  let product = digits.reduce((a, b) => a * b, 1);

  if (sum === product) {
    console.log(n);
  }
}

//42
for (let n = 1; n <= 1000; n++) {
  const str = String(n);
  const rev = Number(str.split('').reverse().join(''));
  if (rev === n + 9) {
    console.log(n);
  }
}

//43
for (let n = 1; n <= 1000; n++) {
  const square = n * n;
  const nStr = String(n);
  const squareStr = String(square);
  if (squareStr.endsWith(nStr)) {
    console.log(n);
  }
}
//45
function reverse(num) {
    return parseInt(num.toString().split("").reverse().join(""));
}

for (let n = 1; n <= 1000; n++) {
    let rev = reverse(n);
    let diff = Math.abs(n - rev);
    if (diff % 9 === 0) {
        console.log(n);
    }
}

//46
function digitSum(n) {
  let sum = 0;
  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }
  return sum;
}

for (let i = 1; i <= 1000; i++) {
  const sum = digitSum(i);
  if (sum * sum === i) {
    console.log(i);
  }
}

//47
for (let i = 1; i <= 1000; i++) {
    let sum = 0;
    let temp = i;
    while (temp > 0) {
        let digit = temp % 10;     
        sum += (digit * digit * digit);
        temp = Math.floor(temp / 10); 
    }
    if (sum === i) {
        console.log(i);
    }
}

//48
for (let i = 2; i <= 1000; i++) {
    let temp = i;
    let reversed = 0;
    
    while (temp > 0) {
        let lastDigit = temp % 10;
        reversed = (reversed * 10) + lastDigit;
        temp = (temp / 10) | 0; 
    }

    let isPrime = true;
    if (reversed < 2) {
        isPrime = false;
    } else {
        for (let j = 2; j < reversed; j++) {
            if (reversed % j === 0) {
                isPrime = false;
                break;
            }
        }
    }

    if (isPrime) {
        process.stdout.write(i + " ");
    }
}
//49
for (let n = 1; n <= 1000; n++) {
  let x = n;
  let sum = 0;
  let prod = 1;

  while (x > 0) {
    const digit = x % 10;
    sum += digit;
    prod *= digit;
    x = Math.floor(x / 10);
  }

  
  if (prod === sum * sum) {
    console.log(n);
  }
}
//50
for (let i = 1; i <= 1000; i++) {
    let temp = i;
    let reversed = 0;
    
    while (temp > 0) {
        let lastDigit = temp % 10;
        reversed = (reversed * 10) + lastDigit;
        temp = (temp / 10) | 0;
    }

    let result = i * reversed;

    if (result % 10 === 1) {
        console.log(`Number: ${i}, Reverse: ${reversed}, Product: ${result}`);
    }
}
