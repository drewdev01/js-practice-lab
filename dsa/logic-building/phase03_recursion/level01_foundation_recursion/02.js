//Print numbers from n down to 1 using recursion

let n=5
function rec(n){
if(n<1)return
console.log(n)
rec(n-1)
}
rec(n)