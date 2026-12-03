const http = require('http');
const fs = require('fs');
const built = fs.readFileSync('dist/built.txt', 'utf8');
http.createServer((req, res) => res.end('built at ' + built + '\n'))
  .listen(process.env.PORT || 3000, process.env.HOST || '0.0.0.0');
