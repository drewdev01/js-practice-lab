//Print numbers from 1 to n using recursion

let n=5
function rec(i){
if(i<1)return
rec(i-1)
console.log(i)
}
rec(n)

//the below solution does print the output but wrong way
// let n=5
// let i=1
// function rec(n){
// if(n<1)return
// n=n-rec(n-1)
// console.log(i)
// i++
// }

// rec(n)

//reasons
// Broken reuse (dirty state): Your function only works once. 
// You can't compose calls: You can't use it into another calculation cleanly 
// when the real answer is mutating an outside variable.
// It collapses on branching recursion: Right now you only have one recursive call. 
// Soon you'll hit problems that split into two calls (like fib(n - 1) + fib(n - 2) or tree paths), 
// where each branch needs its own independent return value—a single shared outer variable gets trampled immediately.

//alternative solution
// function printIncreasing(current, n) {
// if (current > n) return;
//     console.log(current);
// printIncreasing(current + 1, n);
// }

// printIncreasing(1, 5);