//Replace all occurrences of a character (say ‘a’ → ‘x’) recursively
let str='act'
function replace(str,index=0,current=''){
if(index===str.length)return current
if(str[index]!=='a')current+=str[index] 
else current+='x' 
index++ 
return current+replace(str,index)
}

console.log(replace(str))

// //refined method as we dont need to repeat current between calls
// const char = str[index] === 'a' ? 'x' : str[index]
// // which is same as
// let char
// if (str[index] === 'a') {
//   char = 'x'
// } else {
//   char = str[index]
// }

// function replaceCharRecursive(text, index, oldChar, newChar) {
// if (index == text.length) return "";
// let ch = text[index] == oldChar ? newChar : text[index];
// return ch + replaceCharRecursive(text, index + 1, oldChar, newChar);
// }

// let text = "banana";
// console.log(replaceCharRecursive(text, 0, 'a', 'x'));
