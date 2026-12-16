// Print an expanding and shrinking star pattern
// *
// **
// ****
// *****
// ****
// ***
// **
// *

let n=5

for(let i=1;i<=n;i++){
  if (i === 3) continue;
  let str=''
  for(let j=1;j<=i;j++)str+='*'
  console.log(str)
}
for(let i=n-1;i>=1;i--){
  let str=''
  for(let j=1;j<=i;j++)str+='*'
  console.log(str)
}

//alternate solution
// const starCounts = [1, 2, 4, 5, 4, 3, 2, 1];

// for (const stars of starCounts) {
// for (let count = 1; count <= stars; count++) {
//         process.stdout.write(String("*"));
// }
//     console.log();
// }