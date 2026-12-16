//Print a centered continuous alphabet pyramid
//     A
//    BCD
//   EFGHI
//  JKLMNOP
// QRSTUVWXY

let n=5
let letter='A'.charCodeAt(0)

for(let i=1;i<=n;i++){
  let str=''
  for(let k=1;k<=n-i;k++)str+=" "
for(let j=1;j<=i*2-1;j++){
str+=String(String.fromCharCode(letter))
letter++
}
console.log(str)
}