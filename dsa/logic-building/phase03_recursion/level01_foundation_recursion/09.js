//Print Fibonacci series up to n terms recursively
let n=3
function fib(n,a,b){
if(n<1)return n
console.log(a)
return fib(n-1,b,a+b)  
}
fib(n,0,1)

//alternate solution

// function fib(k) {
//   if (k <= 1) return k;
//   return fib(k - 1) + fib(k - 2);
// }

// function printFib(n) {
//   if (n < 1) return;
//   printFib(n - 1);
//   console.log(fib(n - 1));
// }

// printFib(5); // 0, 1, 1, 2, 3

//alternate solution

// function printFib(n) {
//   if (n < 1) return;
//   if (n === 1) {
//     console.log(0);
//     return [0, 1];
//   }

//   const [a, b] = printFib(n - 1);
//   console.log(b);
//   return [b, a + b];
// }

// printFib(5); // 0, 1, 1, 2, 3