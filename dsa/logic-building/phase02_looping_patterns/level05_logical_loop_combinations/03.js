//Print all numbers that are palindromes between 1–500

for(let i=1;i<=500;i++){
  let n=i
  let rev=0
  while(n>0){
    rev=rev*10+n%10
    n=Math.trunc(n/10)
  }
  if(rev===i)console.log(i)
}

//alternate solution
// function reverseNumber(number) {
// let value = Math.abs(number);
// let reversed = 0;
// do {
// reversed = reversed * 10 + value % 10;
// value = Math.trunc(value / 10);
// } while (value > 0);
// return number < 0 ? -reversed : reversed;
// }

// function isPalindromeNumber(number) {
// return Math.abs(number) == Math.abs(reverseNumber(number));
// }

// for (let number = 1; number <= 500; number++) if (isPalindromeNumber(number)) console.log(number);