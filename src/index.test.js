import { capitalise, reversedString, calculator } from "./index.js";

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
