// Exercise 2b: reassigning `exports` breaks the link to `module.exports`.
// This function is NOT exported. require() still returns module.exports, which is an empty object.
exports = function greet(name) {
  return `Hello, ${name}!`;
};

// The correct way to export a single function would be:
// module.exports = function greet(name) { return `Hello, ${name}!`; };
