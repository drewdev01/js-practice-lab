//Find HCF (GCD) of two numbers using loops. 

let a=10
let b=90
let small=a
if(b<a)small=b

let hcf=1

for(let i=2;i<=small;i++){
if(a%i===0&&b%i===0)hcf=i
}

console.log(hcf)

//another way
// for (let i = small; i >= 1; i--) {
//   if (a % i === 0 && b % i === 0) {
//     hcf = i;
//     break;
//   }
// }


//can apply euclids division rule
//alternative solution
// let first = 48, second = 18;
// while (second != 0) {
// let remainder = first % second;
// first = second;
// second = remainder;
// }
// console.log("GCD = " + Math.abs(first));

//another way
// function gcd(a, b) {
//   while (b !== 0) {
//     [a, b] = [b, a % b];
//   }
//   return a;
// }