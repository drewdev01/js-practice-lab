//Print a pattern where each row i prints i*i

let n=5
for(let i=1;i<=n;i++){
  let str=''
  for(let j=1;j<=i;j++){
    str+=i*i+" "
  }
  console.log(str)
}

// let rows = 5;
// for (let row = 1; row <= rows; row++) {
// for (let col = 1; col <= row; col++) process.stdout.write((row * row) + " ");
//     console.log();
// }