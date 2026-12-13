// Exercise 2: module.exports vs exports
// Run: node ex2-exports.js
const math = require('./ex2-math');
const greet = require('./ex2-greet');

console.log('ex2-math.js exported:', math);
console.log('math.add(2, 3) =', math.add(2, 3));
console.log('math.multiply(4, 5) =', math.multiply(4, 5));

console.log('ex2-greet.js exported:', greet);
console.log('typeof greet =', typeof greet, '(the function was lost when exports was reassigned)');
