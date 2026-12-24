const express = require('express');
const path = require('path');
const axios = require('axios');

const app = express();
const port = Number(process.env.PORT) || 8080;
const apiKey = process.env.NEWS_API_KEY;

app.use(express.static(__dirname));

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api', async (req, res) => {
  const query = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  const page = Number.parseInt(req.query.page, 10) || 1;
  if (!query || query.length > 100 || !Number.isInteger(page) || page < 1 || page > 100) {
    return res.status(400).json({ error: 'Provide a search query and a valid page number.' });
  }
  if (!apiKey) {
    return res.status(503).json({ error: 'News service is not configured. Set NEWS_API_KEY.' });
  }

  try {
    const response = await axios.get('https://newsapi.org/v2/everything', {
      params: { q: query, pageSize: 10, page, apiKey },
      timeout: 10000,
    });
    return res.json(response.data);
  } catch (error) {
    const status = error.response?.status === 429 ? 429 : 502;
    console.error('News provider request failed:', error.response?.status || error.code || 'unknown');
    return res.status(status).json({ error: 'News provider is temporarily unavailable.' });
  }
});

app.listen(port, () => console.log(`Web Gazette listening on port ${port}`));
