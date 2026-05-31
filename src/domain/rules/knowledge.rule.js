class KnowledgeRule {
  static evaluate(score, threshold) {
    return score >= threshold;
  }
}

module.exports = KnowledgeRule;