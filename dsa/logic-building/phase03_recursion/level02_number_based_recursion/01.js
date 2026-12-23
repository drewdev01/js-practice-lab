//Count the number of digits in a number recursively
 let n=12345
 function count(n){
if(n<1)return 0
return count(Math.trunc(n/10))+1
 }

console.log(count(n))

//alternative solution
// function recursiveDigitCount(number) {
// number = Math.abs(number);  //takes care of negative numbers
// if (number < 10) return 1;
// return 1 + recursiveDigitCount(number / 10);
// }

// // Question 11: : Count the number of digits in a number recursively.
// let number = 98765;
// console.log("Digits = " + recursiveDigitCount(number));