//Print multiplication table of n recursively
let n=7

function mult(n,i=1){
  if(i>10)return
  console.log(i*n)
  i++
  return mult(n,i)
}

mult(n)