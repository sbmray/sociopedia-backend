import rateLimit from "express-rate-limit"; // Added Rate Limiter

export const globalLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 3, // 3 request in 1 min
  message: "Too many requests, please try again later.",
});
