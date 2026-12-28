//Print a star pattern that grows to five rows and then shrinks.
// *
// **
// *** 
// ****
// *****
// *****
// ****
// ***
// **
// *

let n=5
for(let i=1;i<=n;i++){
  let str=''
  for(let j=1;j<=i;j++)str+='*'
  console.log(str)
}
for(let i=n;i>=1;i--){
  let str=''
  for(let j=1;j<=i;j++)str+='*'
  console.log(str)
}

//alternate lower half
// for(let i=1;i<=n;i++){
//   let str=''
//   for(let j=1;j<=n-i+1;j++)str+='*'
//   console.log(str)
// }
