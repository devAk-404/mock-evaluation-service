class PacingRule {
  static evaluate(score, threshold) {
    return score >= threshold;
  }
}

module.exports = PacingRule;