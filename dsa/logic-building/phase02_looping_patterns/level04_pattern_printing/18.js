//Print alphabets in an increasing sequence per row
// A
// A B
// A B C
// A B C D
// A B C D E

let n=5
for(let i=1;i<=n;i++){
  let str=''
  let letter='A'.charCodeAt(0)
  for(let j=1;j<=i;j++){
    str+=String(String.fromCharCode(letter)+' ')
    letter++
  }
  console.log(str)
}

//alternative solution
// let rows = 5;

// for (let row = 1; row <= rows; row++) {
// for (let column = 1; column <= row; column++) {
// let letter = 'A'.charCodeAt(0) + column - 1;
//         process.stdout.write(String(String.fromCharCode(letter) + " ")); 
// } //that extra String is like semicolon; fine,with or without it
//     console.log();
// }