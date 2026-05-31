const KnowledgeRule = require("../rules/knowledge.rule");
const PacingRule = require("../rules/pacing.rule");
const FillerRule = require("../rules/filler.rule");

class RemediationEngine {
  static generate(scores, roleConfig) {
    const remediation = [];

    const mapping = roleConfig.remediationMapping;

    if (
      !KnowledgeRule.evaluate(
        scores.knowledge,
        roleConfig.thresholds.knowledge
      )
    ) {
      remediation.push(mapping.knowledge);
    }

    if (
      !PacingRule.evaluate(
        scores.pacing,
        roleConfig.thresholds.pacing
      )
    ) {
      remediation.push(mapping.pacing);
    }

    if (
      !FillerRule.evaluate(scores.filler_usage)
    ) {
      remediation.push(mapping.filler_usage);
    }

    return remediation;
  }
}

module.exports = RemediationEngine;