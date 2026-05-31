const {
  AI_FAILURE_THRESHOLD
} = require("../../config/constants");

class MockAIProvider {

  async evaluateAnswer(payload) {

    await new Promise(resolve =>
      setTimeout(resolve, 2000)
    );

    const failureChance = Math.random();

    if (failureChance < AI_FAILURE_THRESHOLD) {
      throw new Error("AI Service Unavailable");
    }

    return {
      knowledge: Math.floor(Math.random() * 10) + 1,
      pacing: Math.floor(Math.random() * 10) + 1,
      filler_usage: Math.floor(Math.random() * 10) + 1
    };
  }

}

module.exports = MockAIProvider;