//Convert a number to binary recursively

let n=5
function bin(n,str=''){
if(n===0)return str||'0' //fallback is a string so the function always returns the same type.
str=n%2+str
return bin(Math.trunc(n/2),str)
}

console.log(bin(n))

//alternative solution without accumulator(another parameter)
// let n=3
// function bin(n){
// if(n<=1) return String(n)
// return bin(Math.trunc(n/2))+n%2
// }
// console.log(bin(n))

//alternative solution
// function printBinary(number) {
//   if (number <= 1) {
//     process.stdout.write(String(number));
//     return;
//   }
//   printBinary(Math.trunc(number / 2));
//   process.stdout.write(String(number % 2));
// }

// printBinary(13); // 1101
// console.log();
