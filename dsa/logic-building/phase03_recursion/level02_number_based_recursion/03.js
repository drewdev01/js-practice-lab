//Check if a number is a palindrome using recursion
let num=-1221
let n=num
function pali(n){
  function reverse(n,rev=0){
  if(n===0)return rev
  rev=n%10+rev*10
  return reverse(Math.trunc(n/10),rev)
  }
  // console.log(reverse(n)) //to check if reverse is printing alright
  if(num===reverse(n))return true
  else return false
}

console.log(pali(n))