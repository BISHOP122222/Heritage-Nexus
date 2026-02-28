import rateLimit from 'express-rate-limit';

/**
 * Standard API rate limiter
 * Limits each IP to 100 requests per 15 minutes
 */
export const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    message: {
        status: 429,
        error: 'Too many requests, please try again later.',
        message: 'Rate limit exceeded for this IP.'
    }
});

/**
 * Stricter limiter for authentication routes
 * Limits each IP to 5 requests per 15 minutes
 * Prevents automated Credential Stuffing attacks
 */
export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 15, // Relaxed from 5 to 15 to reduce false positives
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        status: 429,
        error: 'Too many login attempts, please try again later.',
        message: 'For security, we limit login attempts. Please wait 15 minutes or contact support if you are having trouble.'
    }
});
