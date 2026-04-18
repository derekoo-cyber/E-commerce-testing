// Custom middleware that logs every incoming request with timestamp
const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next(); // pass control to the next middleware or route handler
};

module.exports = logger;
