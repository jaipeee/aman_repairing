function apiNotFound(req, res) {
  res.status(404).json({ error: 'Not found' });
}

// Express needs all four arguments to treat this as an error handler.
function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  const status = error.status || 500;
  if (status >= 500) console.error(error);
  res.status(status).json({ error: status >= 500 ? 'Server error' : error.expose ? error.message : 'Request failed' });
}

module.exports = { apiNotFound, errorHandler };
