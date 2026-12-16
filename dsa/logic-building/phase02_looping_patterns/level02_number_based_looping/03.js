//Check if a number is a palindrome. 

let num=1225
let n=num
let reverse=0

while(n>0){
  let a=(n%10)
  reverse=reverse*10+a
  n=Math.trunc(n/10)
}

if(num===reverse)console.log('yes it is palindrome')


  //alternate solution
//   let num = 121;

// if (num < 0) {
//   console.log(false); // Negative numbers are not palindromes
// } else {
//   // Step 1: Count the digits
//   let temp = num;
//   let count = 0;

//   while (temp > 0) {
//     count++;
//     temp = Math.floor(temp / 10);
//   }

//   // Step 2: Reverse using a for loop starting at count
//   temp = num; // Reset temp back to the original number
//   let revStr = "";

//   for (let i = count; i > 0; i--) {
//     let digit = temp % 10;
//     revStr += digit;
//     temp = Math.floor(temp / 10);
//   }

//   // Step 3: Convert back to a number and compare
//   console.log(Number(revStr) === num);
// }

  //alternate solutiion
// let num = 121;
// let temp = num;
// let revStr = "";

// if (num < 0) {
//   console.log(false); // Negative numbers are not palindromes
// } else if (num === 0) {
//   console.log(true);
// } else {
//   while (temp > 0) {
//     let digit = temp % 10;
//     revStr += digit; // Converts digit to string and appends it
//     temp = Math.floor(temp / 10);
//   }

//   console.log(Number(revStr) === num);
// }