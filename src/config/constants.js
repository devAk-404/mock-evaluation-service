require('dotenv').config();

const SCORE_LIMITS = {
  MIN: 1,
  MAX: 10
};

const AI_FAILURE_THRESHOLD = 0.1;

module.exports = {
  port: process.env.PORT || 3000,
  apiPrefix: process.env.API_PREFIX || '/api/v1',
  SCORE_LIMITS,
  AI_FAILURE_THRESHOLD,
};