// Calculate power of a number (xⁿ) using recursion

let x=2
let n=3

function pow(n,x){
  if(n<1)return 1
  return x*pow(n-1,x)
}

console.log(pow(n,x))