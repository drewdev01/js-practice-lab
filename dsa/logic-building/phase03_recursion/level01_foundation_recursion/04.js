//Print only odd numbers from 1 to n recursively

let n=10
function rec(n){
  if(n<1)return
  rec(n-1)
  if(n%2===1)console.log(n)
}

rec(n)