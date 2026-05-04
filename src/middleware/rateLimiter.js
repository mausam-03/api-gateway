import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 min
  max: 20,
  message: "Too many requests, try again later",
});

export default limiter;