// Print pattern of characters (A, AB, ABC, ...) recursively

// Builds a string of the first `count` letters: 1 -> "A", 3 -> "ABC"
function buildRow(count) {
  if (count === 0) return '';
  return buildRow(count - 1) + String.fromCharCode(64 + count); // 65 is 'A'
}

function printCharacterPattern(row, n) {
  if (row > n) return;
  console.log(buildRow(row));
  printCharacterPattern(row + 1, n);
}

printCharacterPattern(1, 5);