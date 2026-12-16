//Print the sum of all odd digits and even digits separately in a number

let n=1332
let sumOdd=0
let sumEven=0

while(n>0){
let dig=n%10
if(dig%2===0)sumEven+=dig
else sumOdd+=dig
n=Math.trunc(n/10)
}

console.log('Sum of odd digits='+sumOdd+' and Sum of even digits='+sumEven)