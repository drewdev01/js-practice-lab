//Print numbers in increasing and decreasing order in same function

//decreasing then increasing
let n=3
function upAndDown(n){
  if(n<1)return 

  //if we want to remove duplicate n
  // if (n === 1) {
  //   console.log(n)   // show the 1
  //   return           // leave, so no second print
  // }
  console.log(n)
  upAndDown(n-1)
  console.log(n)
}

upAndDown(n)

//increasing then decreasing
// function upAndDown(n, max){
//   if (n === max) {       // turnaround
//     console.log(n)
//     return
//   }
//   console.log(n)
//   upAndDown(n + 1, max)  // move toward max
//   console.log(n)
// }

// upAndDown(1, 3)   // 1 2 3 2 1

//if we want duplicate n
// function upAndDown(n, max){
//   if (n > max) return    // stop AFTER max
//   console.log(n)
//   upAndDown(n + 1, max)
//   console.log(n)
// }

// upAndDown(1, 3)   // 1 2 3 3 2 1