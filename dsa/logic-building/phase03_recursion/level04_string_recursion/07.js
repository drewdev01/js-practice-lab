//Print all characters of a string one by one recursively
let str='cat'
function oneByOne(str,index=0){
if(index===str.length)return 
console.log(str[index])
oneByOne(str,index+1)
}

oneByOne(str)