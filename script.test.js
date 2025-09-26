const {
  capitalize,
  reverseString,
  caesarCipher,
  analyzeArray,
  Calculator
} = require('./script'); 

describe("capitalize", () => {
  test("capitalizes first letter", () => {
    expect(capitalize("hello")).toBe("Hello");
    expect(capitalize("world")).toBe("World");
  });
});

describe("reverseString", () => {
  test("reverses a string", () => {
    expect(reverseString("hello")).toBe("olleh");
    expect(reverseString("world")).toBe("dlrow");
  });
});

describe("caesarCipher", () => {
  test("shifts letters correctly", () => {
    expect(caesarCipher("abc", 1)).toBe("bcd");
    expect(caesarCipher("xyz", 2)).toBe("zab");
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });
});

describe("analyzeArray", () => {
  test("calculates average, min, max, length", () => {
    const arr = [1, 2, 3, 4, 5];
    expect(analyzeArray(arr)).toEqual({ average: 3, min: 1, max: 5, length: 5 });
  });

  test("throws error for non-number array", () => {
    expect(() => analyzeArray([1, "a", 3])).toThrow(TypeError);
  });
});

describe("Calculator", () => {
  test("adds correctly", () => {
    expect(Calculator.add(2, 3)).toBe(5);
  });
  test("subtracts correctly", () => {
    expect(Calculator.subtract(5, 3)).toBe(2);
  });
  test("multiplies correctly", () => {
    expect(Calculator.multiply(4, 3)).toBe(12);
  });
  test("divides correctly", () => {
    expect(Calculator.divide(10, 2)).toBe(5);
  });
  test("throws on division by zero", () => {
    expect(() => Calculator.divide(1, 0)).toThrow(RangeError);
  });
  test("throws on non-numbers", () => {
    expect(() => Calculator.add("a", 2)).toThrow(TypeError);
  });
});
