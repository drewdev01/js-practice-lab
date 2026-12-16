// Print a centered palindrome number pyramid.
//     1
//    121
//   12321
//  1234321
// 123454321

let n=5
for(let i=1;i<=n;i++){
  let a=1
  let str=''
  for(let k=1;k<=n-i;k++)str+=' '
  for(let j=1;j<=i;j++){
str+=a
a++
  }
  a--
  for(let l=1;l<=i-1;l++){
    a--
    str+=a
  }
  console.log(str)
}

//alternate solution
// let rows = 5;

// for (let row = 1; row <= rows; row++) {
// for (let space = 1; space <= rows - row; space++) {
//         process.stdout.write(String(" "));
// }
// for (let number = 1; number <= row; number++) {
//         process.stdout.write(String(number));
// }
// for (let number = row - 1; number >= 1; number--) {
//         process.stdout.write(String(number));
// }
//     console.log();
// }