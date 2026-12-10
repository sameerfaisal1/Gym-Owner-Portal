/**
 * Central error handler. AppError becomes a JSON body; everything else is 500.
 */
export function errorHandler(err, _req, res, _next) {
  const status = err.statusCode || 500;
  const message =
    status === 500 ? "Something went wrong on the server" : err.message;

  if (status === 500) {
    console.error(err);
  }

  res.status(status).json({
    success: false,
    message,
  });
}
