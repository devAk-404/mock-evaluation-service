const validateEvaluationRequest = (req, res, next) => {
  const {
    interview_id,
    user_id,
    role_config,
    transcript,
    audio_metadata
  } = req.body;

  if (!interview_id) {
    return res.status(400).json({
      success: false,
      message: "interview_id is required"
    });
  }

  if (!user_id) {
    return res.status(400).json({
      success: false,
      message: "user_id is required"
    });
  }

  if (!role_config) {
    return res.status(400).json({
      success: false,
      message: "role_config is required"
    });
  }

  if (!transcript || typeof transcript !== "string") {
    return res.status(400).json({
      success: false,
      message: "transcript is required and must be a string"
    });
  }

  if (!audio_metadata) {
    return res.status(400).json({
      success: false,
      message: "audio_metadata is required"
    });
  }

  next();
};

module.exports = {
  validateEvaluationRequest
};