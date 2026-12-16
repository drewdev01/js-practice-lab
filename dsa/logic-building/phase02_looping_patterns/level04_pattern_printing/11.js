// Print Numbers in an Increasing Sequence (1, 12, 123, 1234, 12345) 
// 1
// 12
// 123
// 1234
// 12345

let n=5
for(let i=1;i<=n;i++){
      let a=1
  for(let j=1;j<=i;j++){
  process.stdout.write(String(a))
  a++
  }
  console.log()
}

//alternate solution
// let rows = 5;

// for (let row = 1; row <= rows; row++) {
// for (let number = 1; number <= row; number++) {
//         process.stdout.write(String(number));
// }
//     console.log();
// }

//alternate easiest
// let n=5
// for(let i=1;i<=n;i++){
//   let str=''
//   for(let j=1;j<=i;j++)str+=(j)
// console.log(str)
// }