//Calculate the sum of first n odd numbers recursively

let n=5
function Odd(n){
if(n<1)return 0
return n*2-1+Odd(n-1)
}

console.log(Odd(n))