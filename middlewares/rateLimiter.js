const limiter = require('express-rate-limit');

const rateLimit = limiter.rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 20,
    message: "Please Try After 5 mins"
});

module.exports = rateLimit;
