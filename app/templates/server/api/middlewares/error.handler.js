export default function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  const errors = err.errors || [{ message: err.message }];
  res.status(err.status || 500).json({ errors });
}
