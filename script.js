function capitalize(str){
    const cap = str.charAt(0).toUpperCase() + str.slice(1);
    return cap;
}function reverseString(str){
    return str.split('').reverse().join('');
}
const Calculator = {
  
  _toNumber(x) {
    const n = Number(x);
    if (Number.isNaN(n)) throw new TypeError(`Expected a number but got: ${x}`);
    return n;
  },

  add(a, b) {
    const x = this._toNumber(a);
    const y = this._toNumber(b);
    return x + y;
  },

  subtract(a, b) {
    const x = this._toNumber(a);
    const y = this._toNumber(b);
    return x - y;
  },

  multiply(a, b) {
    const x = this._toNumber(a);
    const y = this._toNumber(b);
    return x * y;
  },

  divide(a, b) {
    const x = this._toNumber(a);
    const y = this._toNumber(b);
    if (y === 0) {
     
      throw new RangeError("Division by zero is not allowed.");
    }
    return x / y;
  }
};
function caesarCipher(str,shift){
    return str.split('').map(char => {
        const code = char.charCodeAt(0);
        if(code >= 65 && code <= 90){
            return String.fromCharCode(((code - 65 + shift) % 26) + 65);
        }
        else if(code >= 97 && code <= 122){
            return String.fromCharCode(((code - 97 + shift) % 26) + 97);
        }
        else{
            return char;
        }
    })
    .join('');
}
function analyzeArray(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Input must be an array.");
  }
  if (arr.length === 0) {
    throw new Error("Array must not be empty.");
  }
  if (!arr.every(num => typeof num === "number")) {
    throw new TypeError("Array must contain only numbers.");
  }

  const length = arr.length;
  const sum = arr.reduce((acc, num) => acc + num, 0);
  const average = sum / length;
  const min = Math.min(...arr);
  const max = Math.max(...arr);

  return { average, min, max, length };
}
module.exports = {
  capitalize,
  reverseString,
  caesarCipher,
  analyzeArray,
  Calculator
};
