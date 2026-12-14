# Node Lab (Week 14, Friday class)

```
npm install
cp .env.example .env
npm start          # server: /, /time, /data
npm run grades     # practice challenge: writes grades.json
npm run ex1        # exercise 1: readFileSync vs readFile
npm run ex2        # exercise 2: module.exports vs exports
npm run ex3        # exercise 3: list files and sizes
```

- [Practice exercises](exercises.md)
- [Terminal output](OUTPUT.md)

## Node.js server and Student Grades app

Run `npm install` then `npm start` and open http://localhost:3000/grades for the app.

| Request | What the server does |
|---|---|
| `GET /` | `Welcome` |
| `GET /grades` | Student Grades web app (edit names and scores) |
| `GET /time` | Current time as JSON |
| `GET /data` | Contents of `data.json` |
| `GET /greet?name=Yorqin` | Reads the query string and replies `Hello, Yorqin!` |
| `POST /echo` | Reads the JSON body and sends it back |
| `GET /api/students` | List students with average and grade |
| `POST /api/students` | Add a student `{ name, scores }` |
| `PUT /api/students/:id` | Edit a student's name and scores |
| `DELETE /api/students/:id` | Remove a student |

Invalid input returns `400`, unknown students `404`. Changes are saved to `students.json`. `render.yaml` lets the app be deployed on Render.
