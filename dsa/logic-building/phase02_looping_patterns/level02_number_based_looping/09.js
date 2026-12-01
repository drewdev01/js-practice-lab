//Print Fibonacci series up to n terms.
let n=10
  let a=0
  let b=1
for(let i=0;i<n;i++){
  let c=a+b
  console.log(a)
  a=b
  b=c
}

//another way
// for(let i=1;i<=n;i++){
//   console.log(a)
//   sum=a+b
//   a=b
//   b=sum
// }

//bonus method to do it , array destructuring
// let n = 10, a = 0, b = 1

// for (let i = 0; i < n; i++) {
//   console.log(a)
//   [a, b] = [b, a + b]
// }