export const validateDataInputTypeNumericArray = (data) => {
  if (!Array.isArray(data)) {
    throw new TypeError("Expected an array of numbers");
  }
  for (const element of data) {
    if (typeof element !== "number" || Number.isNaN(element)) {
      throw new TypeError(
        `Expected all array elements to be valid numbers, received ${typeof element}`,
      );
    }
  }
};

export const validateDataInputTypeNumericValue = (input) => {
  if (typeof input !== "number") {
    throw new TypeError("Expected a number");
  }
};
