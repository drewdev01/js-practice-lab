//Find product of digits of a number recursively
let n=223
function prod(n){
  if(n===0)return 1
  return n%10*prod(Math.trunc(n/10))
}

console.log(prod(n))