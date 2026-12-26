//Count vowels in a string recursively
let str='cat'
function vowels(str,count=0){
  if(str.length<1)return count
  if(str[0]==='a'||str[0]==='e'||str[0]==='i'||str[0]==='o'||str[0]==='u') count++
  return vowels(str.substring(1),count)
}

console.log(vowels(str))

//alternative solution
// function isVowel(ch) {
// let lower = ch.toLowerCase();
// return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
// }

// function countVowelsRecursive(text, index) {
// if (index == text.length) return 0;
// return (isVowel(text[index]) ? 1 : 0) + countVowelsRecursive(text, index + 1);
// }

// let text = "recursion";
// console.log("Vowels = " + countVowelsRecursive(text, 0));