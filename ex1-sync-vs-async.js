// Exercise 1: readFileSync blocks, readFile does not.
// Run: node ex1-sync-vs-async.js
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'data.json');

console.log('1. Before readFileSync');
const syncText = fs.readFileSync(file, 'utf8'); // waits here until the file is read
console.log(`2. readFileSync finished: ${syncText.length} characters`);
console.log('3. After readFileSync (this line had to wait)');

console.log('4. Before readFile');
fs.readFile(file, 'utf8', (error, asyncText) => {
  if (error) return console.error(`readFile failed: ${error.message}`);
  console.log(`6. readFile callback: ${asyncText.length} characters (runs last)`);
});
console.log('5. After readFile (runs before the callback, nothing was blocked)');
