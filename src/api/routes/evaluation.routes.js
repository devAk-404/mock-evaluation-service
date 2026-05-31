const express = require('express');
const { evaluateInterview } = require('../controllers/evaluation.controller');
const { validateEvaluationRequest } = require('../validators/evaluation.validator');

const router = express.Router();

router.post('/evaluate', validateEvaluationRequest, evaluateInterview);

module.exports = router;
