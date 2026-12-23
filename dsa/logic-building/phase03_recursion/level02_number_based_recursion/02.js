//Reverse a number recursively.
let num=-123
let n=num
if(num<0)  n=Math.abs(num)

function rev(n,acc=0){
if(n<1)return acc
acc= acc*10+((n)%10)
return rev(Math.trunc(n/10),acc)
}

if(num>=0)console.log(rev(n))
  else console.log(-rev(n))

//we avoid above method cos negatives are handled outside the function

//alternative way to handle negative numbers
// function rev(n, acc = 0) {
//   if (n === 0) return acc; // not n < 1, which stops negatives immediately
//   return rev(Math.trunc(n / 10), acc * 10 + (n % 10));
// }

// console.log(rev(-123)); // -321

//alternative solution to handle negative numbers
// function reverseNumber(num) {
//   // recursive core: non-negative integers only
//   function rev(n, acc = 0) {
//     if (n === 0) return acc;
//     return rev(Math.trunc(n / 10), acc * 10 + (n % 10));
//   }

//   // wrapper: handle the sign once
//   return Math.sign(num) * rev(Math.abs(num));  //Math.sign returns -1 for negative signs and 1 for positive
// }

// console.log(reverseNumber(123));  // 321

//solution without using an accumulator
// function rev(n) {
//   if (Math.abs(n) < 10) return n; // single digit
//   const power = 10 ** (String(Math.abs(n)).length - 1);
//   return (n % 10) * power + rev(Math.trunc(n / 10));
// }

// console.log(rev(-123)); // -321
