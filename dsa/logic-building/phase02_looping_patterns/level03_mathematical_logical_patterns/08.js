// Check if a number is a strong number (sum of factorials of digits = number). 

let n=4058
let a=n
let dig
let sum=0

function fact(n){
  let fact=1
for(let i=2;i<=n;i++){
  fact*=i
}
return fact
}

while(a>0){
dig=a%10
sum+=fact(dig)
a=Math.trunc(a/10)
}

if(sum===n)console.log('its a strong number')