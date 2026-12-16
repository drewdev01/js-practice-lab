//Print all numbers whose sum of digits is even (1–100)

for(let i=1;i<=100;i++){
  let n=i
  let sum=0
  while(n>0){
    sum+=n%10
    n=Math.trunc(n/10)
  }
  if(sum%2===0)console.log(i)
}