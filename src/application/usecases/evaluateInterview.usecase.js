const PluginLoader = require("../../domain/services/pluginLoader");
const logger = require("../../shared/logger/logger");

const AIProviderFactory = require("../../infrastructure/ai/aiProviderFactory");
const RemediationEngine = require("../../domain/services/remediationEngine");
const createCircuitBreaker = require("../../infrastructure/resilience/circuitBreaker");

class EvaluateInterviewUseCase {
  async execute(payload) {

    logger.info(
      "Interview evaluation started",
      {
        interviewId: payload.interview_id,
        userId: payload.user_id,
        role: payload.role_config.role
      }
    );

    const roleConfig = PluginLoader.load(
      payload.role_config.role
    );

    const aiProvider = AIProviderFactory.getProvider();

    const breaker = createCircuitBreaker(
      aiProvider.evaluateAnswer.bind(aiProvider)
    );

    const scores = await breaker.fire(payload);

    if (scores.status === "pending") {

      logger.error(
        "AI evaluation unavailable",
        {
          interviewId: payload.interview_id
        }
      );

      return {
        interviewId: payload.interview_id,
        userId: payload.user_id,
        ...scores
      };
    }

    const remediation = RemediationEngine.generate(
      scores,
      roleConfig
    );

    logger.info(
      "Interview evaluation completed",
      {
        interviewId: payload.interview_id,
        scores
      }
    );

    return {
      interviewId: payload.interview_id,
      userId: payload.user_id,
      evaluationTimestamp: new Date().toISOString(),
      scores,
      remediation,
      status: "completed"
    };
  }
}

module.exports = new EvaluateInterviewUseCase();