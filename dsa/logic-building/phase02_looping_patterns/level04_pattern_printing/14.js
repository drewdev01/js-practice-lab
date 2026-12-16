// Print a continuous digit triangle that wraps after 9
// 1
// 2 3
// 4 5 6
// 7 8 9 0
// 1 2 3 4 5
// 6 7 8 9 0 1
// 2 3 4 5 6 7 8

let n=7
let a=1
for(let i=1;i<=n;i++){
  let str=''
  for(let j=1;j<=i;j++){
      if(a>9)a=0
    str+=String(a)+" "
    a++
  }
    console.log(str)
}

//alternate solution
// let rows = 7;
// let digit = 1;

// for (let row = 1; row <= rows; row++) {
// for (let column = 1; column <= row; column++) {
//         process.stdout.write(String(digit + " "));
// digit++;
// if (digit == 10) {
// digit = 0;
// }
// }
//     console.log();
// }

//another alternative solution

// const rows = 7;
// let num = 1;

// for (let i = 1; i <= rows; i++) {
//   let row = "";
//   for (let j = 1; j <= i; j++) {
//     row += (num % 10) + " ";
//     num++;
//   }
//   console.log(row.trim());
// }

// .trim() removes whitespace (spaces, tabs, and newlines) from both the beginning and the end of a string, 
// leaving any spaces in the middle untouched.

// In the previous snippet, 
// adding " " after every digit leaves an extra trailing space at the end of each line
// so .trim() turns "2 3 " into "2 3" right before printing. 
// It also returns a new string without modifying the original one.