// Print sum of series 1 + 2 + 3 + ... + n recursively and display each step.

//brute force to calculate sum of series upto n showing each addition until last
let n=5

function sums(n,sum=0){
if(n<1)return sum
sum+=n
console.log(sum)
return sums(n-1,sum)
}

console.log(sums(n))


//alternative refined approach
// function recursiveSeriesStep(n) {
// if (n == 0) return 0;
// let partial = recursiveSeriesStep(n - 1);
//     console.log(partial + " + " + n + " = " + (partial + n));
// return partial + n;
// }

// // Question 29: : Print sum of series 1 + 2 + 3 + ... + n recursively and display each step.
// console.log("Total = " + recursiveSeriesStep(5));