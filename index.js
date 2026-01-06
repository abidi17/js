function reverseString() {
  let str = "bonjour";
  return str.split('').reverse().join('');}


  function filterArray(arr) {
  return arr.filter(num => num > 3);
}


function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}