// Print a Right-Aligned Triangle of Stars 
//     *
//    **
//   ***
//  ****
// *****

let n=5

for(let i=1;i<=n;i++){
      for(let k=1;k<=n-i;k++){
      process.stdout.write(String(' '))
    }
  for(let j=1;j<=i;j++){
    process.stdout.write(String('*'))
  }
  console.log()
}