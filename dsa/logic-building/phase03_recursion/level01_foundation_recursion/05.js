// Print sum of first n natural numbers recursively

let n=5

function sum(n){
  if(n<1)return 0
  return n+sum(n-1)
}

console.log(sum(n))