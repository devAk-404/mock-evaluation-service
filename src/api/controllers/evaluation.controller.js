const evaluateInterviewUseCase = require("../../application/usecases/evaluateInterview.usecase");

const evaluateInterview = async (req, res, next) => {
  try {
    const result = await evaluateInterviewUseCase.execute(req.body);

    return res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  evaluateInterview
};