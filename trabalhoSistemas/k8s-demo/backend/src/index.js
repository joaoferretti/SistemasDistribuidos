const express = require('express');
const cors = require('cors');
const os = require('os');

const app = express();
const PORT = 3001;

app.use(cors());

let requestCount = 0;

app.get('/api/info', (req, res) => {
  requestCount++;
  res.json({
    pod: process.env.POD_NAME || os.hostname(),
    node: process.env.NODE_NAME || 'local',
    ip: process.env.POD_IP || '127.0.0.1',
    timestamp: new Date().toISOString(),
    requestCount
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
  console.log(`Pod: ${process.env.POD_NAME || os.hostname()}`);
  console.log(`Node: ${process.env.NODE_NAME || 'local'}`);
});
