// Take 5 numbers as input. If the user enters 0, skip it using continue. At the end, print 
//the sum of all non-zero numbers entered. 

let test=[1,2,3,0,6]
let sum=0

for(let i of test){
if(i===0)continue
sum+=i                  //else is optional
}

console.log(sum)