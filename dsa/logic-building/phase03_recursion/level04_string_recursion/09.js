//Convert a string to uppercase recursively
let str = 'cat'

function uppercase(str, index = 0) {
  if (index === str.length) return ''
  return str[index].toUpperCase() + uppercase(str, index + 1)
}

console.log(uppercase(str)) // CAT