//Print reverse triangle pattern recursively
let n=5

function line(n){
  if(n<1)return
  process.stdout.write('*')
  return line(n-1)
}

function rtriangle(n){
  if(n<1)return
  line(n)
  console.log()
  return rtriangle(n-1)
}

rtriangle(n)