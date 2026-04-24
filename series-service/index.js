const { v4: uuidv4 } = require('uuid');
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

let series = [];

app.get('/series', (req, res) => {
  res.json(series);
});

app.post('/series', (req, res) => {
  const newSeries = {
    id: series.length + 1,
    title: req.body.title
  };

  series.push(newSeries);
  res.status(201).json(newSeries);
});

app.get('/health', (req, res) => {
  res.send('OK');
});

app.listen(3001, () => {
  console.log('Series Service running on port 3001');
});