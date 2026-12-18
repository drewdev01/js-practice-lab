//Find sum of digits of a number recursively
let n=123
function sum(n){
  if(n<1)return 0
  //to check values of every recursive call
  // console.log(n%10)      
  //   console.log(n)
  return sum(Math.trunc(n/10))+n%10
}

console.log(sum(n))