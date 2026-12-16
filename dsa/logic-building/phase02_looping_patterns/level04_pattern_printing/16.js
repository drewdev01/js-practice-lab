// Print a continuous alphabet triangle
// A
// B C
// D E F
// G H I J
// K L M N O

let n=5
let char='A'.charCodeAt(0)
for(let i=1;i<=n;i++){
  for(let j=1;j<=i;j++){
    process.stdout.write(String.fromCharCode(char)+" ")
    char++
  }
  console.log()
}