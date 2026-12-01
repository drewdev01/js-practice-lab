//Print first n terms of an arithmetic progression (a, d). 

let n=5
let a=1
let d=5

for(let i=0;i<n;i++){
  console.log(a)
  a+=d
}

//alternative solution

// let n = 5, firstTerm = 3, difference = 4;
// for (let i = 0; i < n; i++) console.log(firstTerm + i * difference);