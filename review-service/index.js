const { v4: uuidv4 } = require('uuid');
const axios = require('axios');
const express = require('express');
const app = express();

app.use(express.json());
app.use((req, res, next) => {
  const correlationId = req.headers['x-correlation-id'] || uuidv4();

  req.correlationId = correlationId;
  res.setHeader('x-correlation-id', correlationId);

  console.log(JSON.stringify({
    correlationId,
    method: req.method,
    url: req.url
  }));

  next();
});

let reviews = [];

// Criar avaliação
app.post('/reviews', async (req, res) => {
  const { seriesId, season, episode, rating, comment } = req.body;

  try {
    // Verifica se a série existe
    const response = await axios.get(`http://series-service:3001/series`);
    const seriesList = response.data;

    const seriesExists = seriesList.find(s => s.id === seriesId);

    if (!seriesExists) {
      return res.status(400).json({ message: 'Série não encontrada' });
    }

    const newReview = {
      id: reviews.length + 1,
      seriesId,
      season,
      episode,
      rating,
      comment
    };

    reviews.push(newReview);
    res.status(201).json(newReview);

  } catch (error) {
    res.status(500).json({ message: 'Erro ao verificar série' });
  }
});
// Buscar avaliações por série
app.get('/reviews/:seriesId', (req, res) => {
  const seriesId = parseInt(req.params.seriesId);
  const filtered = reviews.filter(r => r.seriesId === seriesId);
  res.json(filtered);
});

// Health check
app.get('/health', (req, res) => {
  res.send('OK');
});

app.listen(3002, () => {
  console.log('Review Service running on port 3002');
});