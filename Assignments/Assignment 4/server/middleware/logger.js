// Custom request logger middleware (like a small morgan clone).
// Logs every request with timestamp, method, URL, status code and response time.
module.exports = function requestLogger(req, res, next) {
  const start = Date.now();
  res.on("finish", function () {
    const duration = Date.now() - start;
    const timestamp = new Date().toISOString();
    console.log(
      `[${timestamp}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
    );
  });
  next();
};
