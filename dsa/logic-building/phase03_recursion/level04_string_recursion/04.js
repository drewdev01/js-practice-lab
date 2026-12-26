//Remove all spaces from a string recursively
let str='   cat'
function spaces(str,count=str.length){
  if(count<1)return str
  if(str[0]===' ') str=str.substring(1)
    count--
  return spaces(str,count)
}

console.log(spaces(str))

//alternative solution
// function removeSpacesRecursive(text, index) {
// if (index == text.length) return "";
// let ch = text[index];
// return (ch == ' ' ? "" : ch) + removeSpacesRecursive(text, index + 1);
// }

// let text = "lo g ic";
// console.log(removeSpacesRecursive(text, 0));