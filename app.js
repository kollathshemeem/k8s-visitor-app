const express = require('express');
const redis = require('redis');

const app = express();
const PORT = process.env.PORT || 3000;
const REDIS_HOST = process.env.REDIS_HOST || 'localhost';
const REDIS_PORT = process.env.REDIS_PORT || 6379;

const client = redis.createClient({
  url: `redis://${REDIS_HOST}:${REDIS_PORT}`
});

client.on('error', (err) => console.error('Redis Client Error:', err));

app.get('/', async (req, res) => {
  try {
    const visits = await client.incr('visits');
    res.send(`
      <h1>DevOps Training Project</h1>
      <p>Total Visits: <strong>${visits}</strong></p>
      <p>Served by Pod/Container: <code>${process.env.HOSTNAME}</code></p>
    `);
  } catch (err) {
    res.status(500).send('Error connecting to Redis');
  }
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy' });
});

async function startServer() {
  await client.connect();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
