export function capitalise(text) {
  if (typeof text === "string") {
    return text.charAt(0).toUpperCase() + text.slice(1);
  } else {
    throw new Error("Parameter is not a string");
  }
}

export function reversedString(text) {
  if (typeof text === "string") {
    return text.split("").reverse().join("");
  } else {
    throw new Error("Parameter is not a string");
  }
}

function addFunc(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    return a + b;
  } else {
    throw new Error("Parameter is not a number");
  }
}

function subtractFunc(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    return a - b;
  } else {
    throw new Error("Parameter is not a number");
  }
}

function divideFunc(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    return a / b;
  } else {
    throw new Error("Parameter is not a number");
  }
}

function multiplyFunc(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    return a * b;
  } else {
    throw new Error("Parameter is not a number");
  }
}

export const calculator = {
  add: addFunc,
  subtract: subtractFunc,
  divide: divideFunc,
  multiply: multiplyFunc,
};
