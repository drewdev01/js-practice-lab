//Count consonants and vowels separately using recursion
let str = 'cat'

function cv(str, index = 0, countC = 0, countV = 0) {
  if (index === str.length) return { consonants: countC, vowels: countV }

  const ch = str[index].toLowerCase()

  if ('aeiou'.includes(ch)) countV++
  else if (ch >= 'a' && ch <= 'z') countC++

  return cv(str, index + 1, countC, countV)
}

console.log(cv(str)) // { consonants: 2, vowels: 1 }

//alternative solution
// function isVowel(ch) {
// let lower = ch.toLowerCase();
// return lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u';
// }

// function countVowelsRecursive(text, index) {
// if (index == text.length) return 0;
// return (isVowel(text[index]) ? 1 : 0) + countVowelsRecursive(text, index + 1);
// }

// function countConsonantsRecursive(text, index) {
// if (index == text.length) return 0;
// let ch = text[index];
// let add = /[A-Za-z]/.test(ch) && !isVowel(ch) ? 1 : 0;
// return add + countConsonantsRecursive(text, index + 1);
// }

// let text = "recursion";
// console.log("Vowels = " + countVowelsRecursive(text, 0));
// console.log("Consonants = " + countConsonantsRecursive(text, 0));

