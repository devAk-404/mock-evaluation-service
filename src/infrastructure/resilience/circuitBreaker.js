const CircuitBreaker = require("opossum");

const createCircuitBreaker = (action) => {
  const options = {
    timeout: 5000,
    errorThresholdPercentage: 50,
    resetTimeout: 10000
  };

  const breaker = new CircuitBreaker(action, options);

  breaker.fallback(() => {
    return {
      status: "pending",
      message: "AI evaluation temporarily unavailable"
    };
  });

  return breaker;
};

module.exports = createCircuitBreaker;