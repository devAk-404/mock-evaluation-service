const express = require('express');

const evaluationRoutes = require('./api/routes/evaluation.routes');
const { apiPrefix } = require('./config/constants');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'UP'
  });
});

app.use(apiPrefix, evaluationRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

module.exports = app;