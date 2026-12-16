//Print a binary triangle with continuous 1 and 0 values
// 1
// 0 1
// 0 1 0
// 1 0 1 0
// 1 0 1 0 1

let n=5
let a=0
for(let i=1;i<=n;i++){
  for(let j=1;j<=i;j++){
      if(a===0)a=1
  else a=0
    process.stdout.write(String(a)+' ')
  }
  console.log()
}

//alternate solution
// let rows = 5;
// let value = 1;

// for (let row = 1; row <= rows; row++) {
// for (let column = 1; column <= row; column++) {
//         process.stdout.write(String(value + " "));
// value = 1 - value;
// }
//     console.log();
// }