import { capitalise, reversedString } from "./index.js";

test("1A: string returned", () => {
  expect(typeof capitalise("test")).toBe("string");
});

test("1B: error if param not string", () => {
  expect(() => capitalise(4)).toThrow(Error);
});

test("1C: first letter capitalised", () => {
  expect(capitalise("sausage")).toBe("Sausage");
});

test("2A: string returned", () => {
  expect(typeof reversedString("test")).toBe("string");
});

test("2B: error if param not string", () => {
  expect(() => reversedString(4)).toThrow(Error);
});

test("2C: string reveresed", () => {
  expect(reversedString("boat")).toBe("taob");
});
