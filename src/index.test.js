import {
  capitalise,
  reversedString,
  calculator,
  ceaserCipher,
  analyseArray,
} from "./index.js";

//capitalise tests
test("1A: string returned", () => {
  expect(typeof capitalise("test")).toBe("string");
});

test("1B: error if param not string", () => {
  expect(() => capitalise(4)).toThrow(Error);
});

test("1C: first letter capitalised", () => {
  expect(capitalise("sausage")).toBe("Sausage");
});

//reversedString tests
test("2A: string returned", () => {
  expect(typeof reversedString("test")).toBe("string");
});

test("2B: error if param not string", () => {
  expect(() => reversedString(4)).toThrow(Error);
});

test("2C: string reveresed", () => {
  expect(reversedString("boat")).toBe("taob");
});

//calculator tests
test("3A: add function result", () => {
  expect(calculator.add(3, 4)).toBe(7);
});

test("3B: number returned", () => {
  expect(typeof calculator.add(3, 4)).toBe("number");
});

test("3C: error if param not number", () => {
  expect(() => calculator.add(3, "pancake")).toThrow(Error);
});

test("3D: works with decimals", () => {
  expect(calculator.add(3.3, 4.8)).toBeCloseTo(8.1);
});

test("4A: subtract function result", () => {
  expect(calculator.subtract(3, 4)).toBe(-1);
});

test("4B: number returned", () => {
  expect(typeof calculator.subtract(3, 4)).toBe("number");
});

test("4C: error if param not number", () => {
  expect(() => calculator.subtract(3, "pancake")).toThrow(Error);
});

test("4D: works with decimals", () => {
  expect(calculator.subtract(4.8, 4.2)).toBeCloseTo(0.6);
});

test("5A: divide function result", () => {
  expect(calculator.divide(8, 2)).toBe(4);
});

test("5B: number returned", () => {
  expect(typeof calculator.divide(3, 4)).toBe("number");
});

test("5C: error if param not number", () => {
  expect(() => calculator.divide(3, "pancake")).toThrow(Error);
});

test("5D: works with decimals", () => {
  expect(calculator.divide(9, 4.5)).toBeCloseTo(2);
});

test("6A: multiply function result", () => {
  expect(calculator.multiply(3, 4)).toBe(12);
});

test("6B: number returned", () => {
  expect(typeof calculator.multiply(3, 4)).toBe("number");
});

test("6C: error if param not number", () => {
  expect(() => calculator.multiply(3, "pancake")).toThrow(Error);
});

test("6D: works with decimals", () => {
  expect(calculator.multiply(3.2, 3)).toBeCloseTo(9.6);
});

test("7A: ceaser returns shifted string", () => {
  expect(ceaserCipher("helloworld", 3)).toBe("khoorzruog");
});

test("7B: ceaser retains original lettercase", () => {
  expect(ceaserCipher("HeLLo World", 3)).toBe("KhOOr Zruog");
});

test("7C: ceaser retains original punctuation", () => {
  expect(ceaserCipher("HeLLo, World!", 3)).toBe("KhOOr, Zruog!");
});

test("7D: ceaser wraps alphabet", () => {
  expect(ceaserCipher("xyz", 3)).toBe("abc");
});

test("7E: error if first param not string", () => {
  expect(() => ceaserCipher(4, 3)).toThrow(Error);
});

test("7E: error if second param not number", () => {
  expect(() => ceaserCipher("hello", "world")).toThrow(Error);
});

test("8A: returns an object", () => {
  expect(typeof analyseArray([1, 2, 3])).toBe("object");
});

test("8B: throws error if param not array", () => {
  expect(() => analyseArray("dog")).toThrow(Error);
});

test("8C: all function result", () => {
  expect(analyseArray([1, 8, 3, 4, 2, 6])).toStrictEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
