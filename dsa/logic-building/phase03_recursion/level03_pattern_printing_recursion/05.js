//Print pattern of numbers recursively (1 to n each row)

//if 1-n means all numbers upto n in each row

let n=5

function number(n){
if(n<1) return
 number(n-1)
process.stdout.write(String(n))
}

// console.log(number(n))  //to check if above function is correct

function num(n,m=n){
if(n<1)return
number(m)
console.log()
num(n-1,m)
}

num(n)


//if 1-n means numbers upto row number in each row

// function printRow(col, row) {
//   if (col > row) return;            // base case: row finished
//   process.stdout.write(col + " ");
//   printRow(col + 1, row);           // replaces i++
// }

// function printNumberPattern(row, n) {
//   if (row > n) return;              // base case: all rows done
//   printRow(1, row);
//   console.log();
//   printNumberPattern(row + 1, n);
// }

// printNumberPattern(1, 5);