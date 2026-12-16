//Print the centered number pattern 5, 545, 54345, 5432345, 543212345
//     5
//    545
//   54345
//  5432345
// 543212345

let n=5
for(let i=1;i<=n;i++){
  let str=''
  let a=5
  for(let j=1;j<=n-i;j++)str+=' '
  for(let k=1;k<=i;k++){
  str+=a
  a--
  }
  a++
  for(let l=1;l<=i-1;l++){
    a++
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

// let start = rows - row + 1;
// for (let number = rows; number >= start; number--) {
//         process.stdout.write(String(number));
// }
// for (let number = start + 1; number <= rows; number++) {
//         process.stdout.write(String(number));
// }
//     console.log();
// }