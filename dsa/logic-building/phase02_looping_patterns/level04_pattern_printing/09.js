//Print a Centered Pyramid of Stars
//     *
//    ***
//   *****
//  *******
// *********

let a=5 //length of how many rows triangle will have
let n=a*2 //only half of numbers in this range will be required
let count=0
for(let i=1;i<=n;i+=2){
  count++
          for(let j=a-count;j>0;j--){
            process.stdout.write(String(' '))}
    for(let k=1;k<=i;k++){
      process.stdout.write(String('*'))}
  console.log()
}

//alternate solution
// let rows = 5;

// for (let row = 1; row <= rows; row++) {
// for (let space = 1; space <= rows - row; space++) {
//         process.stdout.write(String(" "));
// }
// for (let star = 1; star <= 2 * row - 1; star++) {
//         process.stdout.write(String("*"));
// }
//     console.log();
// }

//alternate solution pure js style

// let rows = 5;

// for (let row = 1; row <= rows; row++) {
//   let line = "";

//   for (let space = 1; space <= rows - row; space++) {
//     line += " ";
//   }

//   for (let star = 1; star <= 2 * row - 1; star++) {
//     line += "*";
//   }

//   console.log(line);
// }
