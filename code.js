let numbers=[];
for (let i=1;i<=10;i++){
    numbers.push(i);
}
console.log(numbers.join("-"));

///
let j=0;
for (let i=0;i<=30;i++){
    j=j+i;
}
console.log(j)

///
let evens=[];
for(i=0;i<=50;i++){
    if (i % 2===0){
        evens.push(i);
    }
}
console.log(evens.join(" "));

///
let reverse=[];
for (let i=10;i>=0;i--){
    reverse.push(i);
}
console.log(reverse.join(" "));

///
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

///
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

///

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

///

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

///

let text = "Orange Coding School";
let count = text.toLowerCase().split('').filter(char => char === 'c').length;

console.log(("c repeated ")+count +(" times"));
