// Print a triangle of stars recursively (top-down)
let n=5

function line(n){
  if(n<1)return
  process.stdout.write(String('*'))
  return line(n-1)
}

function triangle(n){
if(n<1)return
line(n)
console.log()
return triangle(n-1)
}

triangle(n)

// In recursion, it's about when you do the work:

// Top-down (head first): work, then recurse. It happens on the way into the stack.
// Bottom-up (on return): recurse, then work. It happens on the way out of the stack.

//alternative solution
// let n = 5

// function line(n) {
//   if (n < 1) return
//   process.stdout.write('*')
//   line(n - 1)
// }

// function triangle(n, row = 1) {
//   if (n < 1) return
//   line(row)                 // print first: top-down
//   console.log()
//   triangle(n - 1, row + 1)  // one less row left, one more star
// }

// triangle(n)

//alternate solution 
//no second parameter

// const total = 5
// function line(n) {
//   if (n < 1) return
//   process.stdout.write('*')
//   line(n - 1)
// }

// function triangle(n) {
//   if (n < 1) return
//   line(total - n + 1)   // 5→1, 4→2, 3→3...
//   console.log()
//   triangle(n - 1)
// }

// triangle(total)