const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

const services = [
  { name: 'Website', status: 'operational' },
  { name: 'API', status: 'operational' },
  { name: 'Database', status: 'degraded' },
  { name: 'Payments', status: 'down' }
];

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/status', (req, res) => {
  res.json({
    updatedAt: new Date().toISOString(),
    services: services
  });
});

app.listen(PORT, () => {
  console.log('Server started: http://localhost:' + PORT);
});