# Terminal output

Real output from running each file in this repo (Node v22.23.5).

## Lab: Node.js server (`server.js`)

```
$ npm start
◇ injected env (1) from .env
Server running at http://localhost:3000

$ curl -i http://localhost:3000/
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8

Welcome


$ curl -i http://localhost:3000/time
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{"time":"2026-12-13T13:58:10.202Z"}


$ curl -i http://localhost:3000/data
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{
  "course": "Web Programming",
  "week": 14,
  "topics": ["http", "fs", "dotenv"]
}


$ curl -i http://localhost:3000/nope
HTTP/1.1 404 Not Found
Content-Type: text/plain; charset=utf-8

Not Found
```

## Practice challenge: grade calculator (`grades.js`)

```
$ npm run grades
┌─────────┬──────────┬─────────┬───────┐
│ (index) │ name     │ average │ grade │
├─────────┼──────────┼─────────┼───────┤
│ 0       │ '김민준' │ 85      │ 'B'   │
│ 1       │ '이서연' │ 93.33   │ 'A'   │
│ 2       │ '박지훈' │ 71.67   │ 'C'   │
│ 3       │ '최수아' │ 63.67   │ 'D'   │
│ 4       │ '정도윤' │ 54      │ 'F'   │
└─────────┴──────────┴─────────┴───────┘
```

The results are also written to `grades.json`.

## Exercise 1: `readFileSync` vs `readFile` (`ex1-sync-vs-async.js`)

```
$ node ex1-sync-vs-async.js
1. Before readFileSync
2. readFileSync finished: 86 characters
3. After readFileSync (this line had to wait)
4. Before readFile
5. After readFile (runs before the callback, nothing was blocked)
6. readFile callback: 86 characters (runs last)
```

Line 3 waited for `readFileSync`. Line 5 ran before the `readFile` callback, because `readFile` did not block.

## Exercise 2: `module.exports` vs `exports` (`ex2-exports.js`)

```
$ node ex2-exports.js
ex2-math.js exported: { add: [Function (anonymous)], multiply: [Function (anonymous)] }
math.add(2, 3) = 5
math.multiply(4, 5) = 20
ex2-greet.js exported: {}
typeof greet = object (the function was lost when exports was reassigned)
```

## Exercise 3: list files and sizes (`list-files.js`)

```
$ node list-files.js
.env.example: 10 bytes
.gitignore: 31 bytes
README.md: 220 bytes
data.json: 86 bytes
ex1-sync-vs-async.js: 780 bytes
ex2-exports.js: 443 bytes
ex2-greet.js: 369 bytes
ex2-math.js: 189 bytes
exercises.md: 1313 bytes
grades.js: 803 bytes
grades.json: 361 bytes
list-files.js: 397 bytes
package-lock.json: 718 bytes
package.json: 293 bytes
server.js: 1069 bytes
students.json: 258 bytes
```

## Exercise 4: `.gitignore`

```
$ cat .gitignore
node_modules/
.env
grades.json
```
