//Find LCM of two numbers using loops. 

let a =12
let b=7

let big=a
if(b>a)big=b

let n=big
let lcm=big

while( n<=a*b){
if(n%a===0&&n%b===0){
lcm=n
break
}
n+=big
}

console.log(lcm)

//alternative solution
// LCM(a, b) = |a * b| / GCD(a, b)
// let first = 12, second = 18;
// let a = first, b = second;
// while (b != 0) {
// let remainder = a % b;
// a = b;
// b = remainder;
// }
// let lcm = Math.abs(first * second) / Math.abs(a);
// console.log("LCM = " + lcm);