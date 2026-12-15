const http = require('node:http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });

  res.end(JSON.stringify({
    status: 'ok',
    application: 'MedTest Cloud Test',
    message: 'Cloud server is working!',
    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime())
  }, null, 2));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`MedTest Cloud Test running on port ${PORT}`);
});
