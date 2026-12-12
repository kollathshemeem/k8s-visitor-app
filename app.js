const express = require('express');
const redis = require('redis');

const app = express();
const PORT = process.env.PORT || 3000;
const REDIS_HOST = process.env.REDIS_HOST || 'localhost';
const REDIS_PORT = process.env.REDIS_PORT || 6379;
const REDIS_PASSWORD = process.env.REDIS_PASSWORD || '';

const redisUrl = REDIS_PASSWORD
  ? `redis://:${REDIS_PASSWORD}@${REDIS_HOST}:${REDIS_PORT}`
  : `redis://${REDIS_HOST}:${REDIS_PORT}`;

const client = redis.createClient({
  url: redisUrl
});

client.on('error', (err) => console.error('Redis Client Error:', err));

app.get('/', async (req, res) => {
  try {
    const visits = await client.incr('visits');
    res.send(`
      <h1>DevOps Training Project - v3 (Secured & Persistent)</h1>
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
