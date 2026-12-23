// Print a square of stars recursively (n×n)
let n=4
let m=4
function line(n){
if(n<1) return
process.stdout.write(String('*'))
return line(n-1)
}

function square(n,m){
  if(n<1)return
  line(m)
  console.log()
  return square(n-1,m)
}

square(n,m)

//alternative ways with only 1 parameter

//alternative #1
// function line(n) {
//   if (n < 1) return
//   process.stdout.write('*')
//   line(n - 1)
// }

// function square(rows, width = rows) {
//   if (rows < 1) return
//   line(width)
//   console.log()
//   square(rows - 1,width) // omit width and you get a triangle
// }

// square(4)

//alternative #2
// function line(n) {
//   if (n < 1) return
//   process.stdout.write('*')
//   line(n - 1)
// }

// function square(n) {
//   function row(i) {
//     if (i < 1) return
//     line(n)        // width: n from the outer scope
//     console.log()
//     row(i - 1)     // rows left: i
//   }
//   row(n)
// }

// square(4)

//alternative #3
// function line(n) {
//   if (n < 1) return
//   process.stdout.write('*')
//   line(n - 1)
// }

// function square(rows, width) {
//   if (rows < 1) return
//   line(width)
//   console.log()
//   square(rows - 1, width)
// }

// const n = 4
// square(n, n)

