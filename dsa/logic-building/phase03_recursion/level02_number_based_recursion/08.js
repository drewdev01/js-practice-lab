// Calculate the sum of first n even numbers recursively
let n=5
function sumEven(n,sum=0,i=0){
  if(n===0)return sum
sum+=i
i+=2
return sumEven(n-1,sum,i)

}

console.log(sumEven(n))

//alternative solution
// function sumFirstNEvenRecursive(n) {
//   if (n <= 0) return 0;
//   return 2 * n + sumFirstNEvenRecursive(n - 1);
// }

// console.log(sumFirstNEvenRecursive(5)); // 2 + 4 + 6 + 8 + 10 = 30 
//convention can be to start even numbers from 2 at times even if 0 is even
//usually mentioned in questions