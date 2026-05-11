import { capitalise } from "./index.js";

test("1A: string returned", () => {
  expect(typeof capitalise("test")).toBe("string");
});

test("1B: error if param not string", () => {
  expect(() => capitalise(4)).toThrow(Error);
});

test("1C: first letter capitalised", () => {
  expect(capitalise("sausage")).toBe("Sausage");
});
