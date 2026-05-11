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
