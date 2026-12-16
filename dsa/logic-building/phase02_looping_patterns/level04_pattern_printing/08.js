//Print Stars in Odd Numbers (1, 3, 5, 7, 9) 
// *
// ***
// *****
// *******
// *********

for(let i=1;i<=9;i+=2){
  for(let j=1;j<=i;j++)process.stdout.write('*')
    console.log()
} 

//alternate solution
// let row=5
// for(let i=1;i<=row;i++){
//   for(let j=1;j<=2*i-1;j++)process.stdout.write('*')
//     console.log()
// }