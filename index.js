const express = require('express');
const app = express();
const PORT = 3000;

const services = [
  { name: 'Website', status: 'operational' },
  { name: 'API', status: 'operational' },
  { name: 'Database', status: 'degraded' },
  { name: 'Payments', status: 'down' }
];

app.get('/', (req, res) => {
  res.send('Live Status Dashboard is running');
});

app.get('/api/status', (req, res) => {
  res.json({
    updatedAt: new Date().toISOString(),
    services: services
  });
});

app.listen(PORT, () => {
  console.log('Server started: http://localhost:' + PORT);
});