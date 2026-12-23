//Print a triangle of stars recursively (bottom-up)
let n=5

function line(n){
  if(n<1)return
   line(n-1)
     process.stdout.write(String('*'))
}

function triangle(n){
if(n<1)return
triangle(n-1)
line(n)
console.log()
}

triangle(n)