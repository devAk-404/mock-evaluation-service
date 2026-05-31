const MockAIProvider = require("./mockAIProvider");

class AIProviderFactory {

  static getProvider() {
    return new MockAIProvider();
  }

}

module.exports = AIProviderFactory;