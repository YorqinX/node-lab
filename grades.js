const fs = require('fs/promises');
const path = require('path');

const gradeFor = (avg) => {
  if (avg >= 90) return 'A';
  if (avg >= 80) return 'B';
  if (avg >= 70) return 'C';
  if (avg >= 60) return 'D';
  return 'F';
};

async function main() {
  const text = await fs.readFile(path.join(__dirname, 'students.json'), 'utf8');
  const results = JSON.parse(text).map(({ name, scores }) => {
    const average = scores.reduce((sum, s) => sum + s, 0) / scores.length;
    return { name, average: Number(average.toFixed(2)), grade: gradeFor(average) };
  });

  await fs.writeFile(path.join(__dirname, 'grades.json'), JSON.stringify(results, null, 2));
  console.table(results);
}

main().catch((error) => {
  console.error(`Could not calculate grades: ${error.message}`);
  process.exitCode = 1;
});
