//Find the smallest and largest digit in a given number

let n=123
  let largest=n%10
  let smallest=n%10
while(n>0){
  let dig=n%10
  if(dig>largest)largest=dig
  if(dig<smallest)smallest=dig
  n=Math.trunc(n/10)
}

console.log('smallest is '+smallest+' and largest is '+largest)

//alternative solution
// let number = 58231;
// let value = Math.abs(number);
// let smallest = 9, largest = 0;
// do {
// let digit = value % 10;
// if (digit < smallest) smallest = digit;
// if (digit > largest) largest = digit;
// value = Math.trunc(value / 10);
// } while (value > 0);
// console.log("Smallest = " + smallest + ", Largest = " + largest);