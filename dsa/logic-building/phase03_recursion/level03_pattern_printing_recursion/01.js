//Print a line of n stars recursively
let n=5
function line(n,str=''){
  if(n<1)return str
  str+='*'
  return line(n-1,str)
}

console.log(line(n))

//alternative solution
// function printStars(n) {
// if (n == 0) return
// process.stdout.write(String("*"))
// printStars(n - 1)
// }

// // Question 21: : Print a line of n stars recursively.
// printStars(5)
// console.log()