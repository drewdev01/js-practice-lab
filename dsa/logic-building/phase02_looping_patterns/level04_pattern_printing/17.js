//Print repeated alphabets per row
// A
// B B
// C C C
// D D D D
// E E E E E

let n=5
let letter='A'.charCodeAt(0)
for(let i=1;i<=n;i++){
  for(let j=1;j<=i;j++){
    process.stdout.write(String.fromCharCode(letter)+' ')
  }
  letter++
  console.log()
}

//alternate solution
// let rows = 5;

// for (let row = 1; row <= rows; row++) {
// let letter = 'A'.charCodeAt(0) + row - 1;
// for (let column = 1; column <= row; column++) {
//         process.stdout.write(String(String.fromCharCode(letter) + " "));
// }
//     console.log();
// }
