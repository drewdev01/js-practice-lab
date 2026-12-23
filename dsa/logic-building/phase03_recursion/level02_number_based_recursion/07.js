//Print digits of a number in words recursively (e.g., 123 → “one two three”).
let n=1230
let words=['zero ','one ','two ','three ','four ','five ','six ','seven ','eight ','nine ']
function numWords(n,str=''){
  if(n===0)return str
str=words[n%10]+str
return numWords(Math.trunc(n/10),str)
}

console.log(numWords(n))

//alternative solution
// function printDigitsInWords(number) {
// let words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
// if (number == 0) return;
// printDigitsInWords(Math.trunc(number / 10));
//     process.stdout.write(String(words[number % 10] + " "));
// }

// // Question 17: : Print digits of a number in words recursively (e.g., 123 -> "one two three").
// printDigitsInWords(123);
// console.log()