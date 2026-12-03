// writes dist/built.txt, or fails on purpose while FAIL is true
const fs = require('fs');
const FAIL = false;
if (FAIL) {
  console.error('build failed on purpose');
  process.exit(1);
}
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/built.txt', String(Date.now()));
