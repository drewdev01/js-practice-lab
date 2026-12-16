//Print Stars and Spaces Alternating (Stars and Blank Spaces) 
//Added b instead of space , b is the blank space
// bbbb*
// bbb*b*
// bb*b*b*
// b*b*b*b*
// *b*b*b*b*

let n=5

for (let i=1;i<=n;i++){
  for(let k=1;k<=n-i;k++)process.stdout.write(" ")
  for(let j=1;j<=i;j++){
process.stdout.write("*")
  if(j<i)process.stdout.write(" ")   //can use b isntead of  blank for checking if space is being peinted or not
  }  
    console.log()
}

//alternate
// let n = 5;

// for (let i = 1; i <= n; i++) {
//   let line = "";

//   for (let k = 1; k <= n - i; k++) {
//     line += " ";
//   }

//   for (let j = 1; j <= i; j++) {
//     line += "*";
//     if (j < i) {
//       line += " ";
//     }
//   }

//   console.log(line);
// }