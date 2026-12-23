export const assertCallback = (callback) => {
  if (typeof callback !== "function") throw new Error("Expected a callback");
};
