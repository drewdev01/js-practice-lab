// Find nCr (Combination formula) recursively using Pascal’s relation
let n = 4;
let r = 2;

function nCr(n, r) {
  if (n < 0 || r < 0 || r > n) return 0;
  if (r === 0 || r === n) return 1;
  if (r === 1) return n;

  return nCr(n - 1, r) + nCr(n - 1, r - 1);
}

console.log(nCr(n, r)); // 6