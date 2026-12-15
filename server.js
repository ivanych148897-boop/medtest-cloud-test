const http = require('node:http');
const { Pool } = require('pg');

const PORT = process.env.PORT || 3000;

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: 10000,
      idleTimeoutMillis: 10000,
      max: 2
    })
  : null;

if (pool) {
  pool.on('error', () => {
    console.error('Database pool error');
  });
}

const server = http.createServer(async (req, res) => {
  let database = 'not_configured';
  let status = 'ok';

  if (pool) {
    try {
      await pool.query('SELECT 1');
      database = 'connected';
    } catch (error) {
      database = 'connection_failed';
      status = 'error';
      console.error('Database connection failed:', error.code || 'UNKNOWN');
    }
  } else {
    status = 'error';
  }

  res.writeHead(status === 'ok' ? 200 : 503, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });

  res.end(JSON.stringify({
    status,
    application: 'MedTest Cloud Test',
    database,
    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime())
  }, null, 2));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`MedTest Cloud Test running on port ${PORT}`);
});
