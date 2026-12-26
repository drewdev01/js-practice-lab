// Check if a string is palindrome using recursion
let str='mom'
function isPali(str){
function pali(str){
if(str<1)return ''
return pali(str.substring(1))+str[0]
}
if(str===pali(str))return true
else return false
}


console.log(isPali(str))