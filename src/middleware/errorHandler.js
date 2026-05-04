import logger from "../config/logger.js";

const errorHandler = (err, req, res, next) => {
  logger.error({
    requestId: req.requestId,
    message: err.message,
    stack: err.stack,
  });

  res.status(500).json({
    message: "Internal Server Error",
    requestId: req.requestId,
  });
};

export default errorHandler;