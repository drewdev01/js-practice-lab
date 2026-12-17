//Print factorial of each number from 1 to n

let n=5

for(let i=1;i<=n;i++){
  let fact=1
for(let j=2;j<=i;j++){   //even if loop doesnt run, default value is 1
  fact*=j
}
console.log(fact)
}

//alternative solution
// function factorial(number) {
// let result = 1;
// for (let value = 2; value <= number; value++) result *= value;
// return result;
// }

// // Question 38: : Print factorial of each number from 1 to n.
// let n = 6;
// for (let number = 1; number <= n; number++) console.log(number + "! = " + factorial(number));