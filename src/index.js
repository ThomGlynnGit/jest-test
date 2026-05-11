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

export function ceaserCipher(text, shift) {
  if (typeof text === "string" && typeof shift === "number") {
    let result = "";

    for (let i = 0; i < text.length; i++) {
      if (isLetter(text[i])) {
        result += shiftLetter(text[i], shift);
      } else {
        result += text[i];
      }
    }
    return result;
  } else {
    throw new Error("Please enter a string and a number");
  }
}

function shiftLetter(char, num) {
  const wrappedCode = wrapAlphabet(char.charCodeAt(), num);
  return String.fromCharCode(wrappedCode);
}

function isLetter(str) {
  return (
    (str.charCodeAt() > 64 && str.charCodeAt() < 91) ||
    (str.charCodeAt() > 96 && str.charCodeAt() < 123)
  );
}

function wrapAlphabet(charCode, num) {
  if (charCode > 64 && charCode < 91 && charCode + num > 90) {
    for (let i = 0; i < num; i++) {
      charCode += 1;
      if (charCode === 91) {
        charCode = 66;
      }
    }
  } else if (charCode > 96 && charCode < 123 && charCode + num > 122) {
    for (let i = 0; i < num; i++) {
      charCode += 1;
      if (charCode === 123) {
        charCode = 97;
      }
    }
  } else {
    charCode += num;
  }
  return charCode;
}

export function analyseArray(arr) {
  if (Array.isArray(arr)) {
    return {
      average: average(arr),
      min: min(arr),
      max: max(arr),
      length: arr.length,
    };
  } else {
    throw new Error("Need to enter an array");
  }
}

function average(arr) {
  const result = arr.reduce((a, b) => a + b) / arr.length;
  return result;
}

function min(arr) {
  return Math.min(...arr);
}

function max(arr) {
  return Math.max(...arr);
}
