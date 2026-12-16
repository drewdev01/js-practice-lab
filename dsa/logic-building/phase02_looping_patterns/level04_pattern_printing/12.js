//Print Repeated Numbers per Row (Same Number Repeated) 
// 1
// 22
// 333
// 4444
// 55555

let n=5
for(let i=1;i<=n;i++){
  let a=i
  for(let j=1;j<=i;j++)process.stdout.write(String(a))
  console.log()
}

//alternate solution
// let rows = 5;

// for (let row = 1; row <= rows; row++) {
// for (let column = 1; column <= row; column++) {
//         process.stdout.write(String(row));
// }
//     console.log();
// }