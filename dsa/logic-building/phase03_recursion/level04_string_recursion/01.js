//Reverse a string using recursion
let str='logic'
function revs(str,i=1,rev=''){
  if(i>str.length)return rev
rev+=str[str.length-i]
i++
return revs(str,i,rev)
}

console.log(revs(str))

//alternative solution
// function reverseRecursive(text) {
// if (text.length === 0) return "";
// return reverseRecursive(text.substring(1)) + text[0];
// }

// let text = "cat";
// console.log(reverseRecursive(text));