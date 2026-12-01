//Find the sum of all factors of a number. 

let n=30
let sum=0

for(let i=1;i<=n;i++){
  if(n%i===0)sum+=i
}

console.log(sum)