/**
 * Application error with an HTTP status code.
 * The error middleware converts this into a JSON response.
 */
export class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    this.name = "AppError";
  }
}
