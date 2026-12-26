//Remove all occurrences of a character from a string recursively
let str='aaaaaaaah'
function remove(str,index=0){
if(index===str.length)return ''
const current=str[index]==='a'?'':str[index]
return current+remove(str,index+1)
}

console.log(remove(str))

//alternative solution
// function removeCharRecursive(text, index, target) {
// if (index == text.length) return "";
// let ch = text[index];
// return (ch == target ? "" : ch) + removeCharRecursive(text, index + 1, target);
// }

// // Question 36: : Remove all occurrences of a character from a string recursively.
// let text = "banana";
// console.log(removeCharRecursive(text, 0, 'a'));
