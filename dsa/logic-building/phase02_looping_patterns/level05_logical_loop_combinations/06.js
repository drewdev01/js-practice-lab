//Print all numbers from 1–n whose binary representation has an even number of 1s

let n=5
for(let i=1;i<=n;i++){
const oneCount = i.toString(2).split("1").length - 1
if(oneCount%2===0)console.log(i)
}

//alternative solution
//Kernighan's trick
//requires undersstanding of binary numbers

// let n = 5;

// for (let i = 1; i <= n; i++) {
//   let num = i;      // make a copy so we do not destroy the loop counter i
//   let oneCount = 0; // counts how many 1s we erase

//   while (num > 0) {
//     num = num & (num - 1); // erase the rightmost 1 bit (shorthand: num &= num - 1)
//     oneCount++;            // record that we erased one 1
//   }

//   if (oneCount % 2 === 0) {
//     console.log(i); // print the original number, since num is now 0
//   }
// }