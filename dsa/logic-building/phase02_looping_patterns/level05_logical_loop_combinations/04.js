//Print numbers between 1–100 whose digits add up to a multiple of 3

for(let i=1;i<=100;i++){
  let sum=0
  let n=i
  while(n>0){
    sum+=n%10
    n=Math.trunc(n/10)
  }
  if(sum%3===0)console.log(i)
}

//alternative solution
// function sumDigits(number) {
// let value = Math.abs(number);
// let sum = 0;
// do {
// sum += value % 10;
// value = Math.trunc(value / 10);
// } while (value > 0);
// return sum;
// }

// for (let number = 1; number <= 100; number++) if (sumDigits(number) % 3 == 0) console.log(number);