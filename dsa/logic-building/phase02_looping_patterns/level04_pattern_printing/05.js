// Print an Increasing Triangle of Stars 
// *
// **
// ***
// ****
// *****

//crrative solution
  let n=5
  let str='*'

  for(let i=1;i<=n;i++){
    console.log(str)
    str+='*'
  }

  // alternate solution

  // let rows = 5;

  // for (let row = 1; row <= rows; row++) {
  // for (let column = 1; column <= row; column++) {
  //         process.stdout.write(String("*"));
  // }
  //     console.log();
  // }