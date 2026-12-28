// Print Stars in Even Numbers (2, 4, 6, 8, 10) 
// **
// ****
// ******
// ********
// **********

for(let i=2;i<=10;i++){
  if(i%2===0){
    for(let j=1;j<=i;j++)process.stdout.write(String('*'))
      console.log()
  }
}

//alternate solution
// for (let stars = 2; stars <= 10; stars += 2) {
// for (let count = 1; count <= stars; count++) {
//         process.stdout.write(String("*"));
// }
//     console.log();
// }

//alternate solution
// for (let stars = 1; stars <= 5; stars ++) {
// for (let count = 1; count <= stars*2; count++) {
//         process.stdout.write(String("*"));
// }
//     console.log();
// }