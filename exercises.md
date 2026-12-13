# Week 14 (Friday class): practice exercises

## Exercise 1
**What is the main difference between `readFileSync` and `readFile`?**

`readFileSync` is synchronous: it blocks the Node.js process until the file is completely read, so all other code waits. `readFile` (or `readFile` from `fs/promises` with `await`) is asynchronous: it starts the read and returns control to the event loop, so Node can handle other requests while waiting. Use async methods in servers to avoid blocking.

Code: [`ex1-sync-vs-async.js`](ex1-sync-vs-async.js). Run it with `node ex1-sync-vs-async.js`.

## Exercise 2
**What is the difference between `module.exports` and `exports` in CommonJS?**

`exports` is a reference to `module.exports`, so `exports.add = (a, b) => a + b` works. Reassigning `exports` directly (`exports = function () {}`) breaks the reference and nothing gets exported. To export a single value, use `module.exports = ...`.

Code: [`ex2-math.js`](ex2-math.js) adds to `exports` (works), [`ex2-greet.js`](ex2-greet.js) reassigns `exports` (exports nothing), and [`ex2-exports.js`](ex2-exports.js) requires both. Run it with `node ex2-exports.js`.

## Exercise 3
**Print the names and sizes of all files in the current directory.**

See [`list-files.js`](list-files.js). Run it with `node list-files.js`.

## Exercise 4
**Why should `node_modules` be added to `.gitignore`?**

It can contain a very large number of files, it can be recreated with `npm install` from `package.json`, and committing it makes the repository large and slow to clone. It may also contain platform-specific binaries that differ between operating systems.

See [`.gitignore`](.gitignore). Terminal output for all four exercises is in [OUTPUT.md](OUTPUT.md).
