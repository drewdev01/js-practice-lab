//Print the string in reverse order recursively (without using loops)
let str='cat'
function reverse(str,index=str.length-1){
if(index<0)return 
console.log(str[index])
reverse(str,index-1)
}

reverse(str)

//alternative solution
// function printReverseRecursive(text, index) {
// if (index == text.length) return;
// printReverseRecursive(text, index + 1);
//     process.stdout.write(String(text[index]));
// }

// printReverseRecursive("logic", 0);
// console.log();