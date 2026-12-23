//Find GCD (HCF) of two numbers using Euclid’s algorithm recursively

//Euclids algorithm in a nutshell
//gcd(a, b) = gcd(b, a mod b) until the remainder becomes 0; the last non‑zero remainder is the GCD.

let a=25
let b=5

function hcf(a,b){
if(b===0)return a;
// [a,b]=[b,a%b]
return hcf(b,a%b)
}

console.log(hcf(a,b))