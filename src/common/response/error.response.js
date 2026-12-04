const badRequestResponse = (message) => {
  const error = new Error(message);
  error.statusCode = 400;
  throw error;
};

const notFoundResponse = (message) => {
  const error = new Error(message);
  error.statusCode = 404;
  throw error;
};

const forbiddenResponse = (message) => {
  const error = new Error(message);
  error.statusCode = 403;
  throw error;
};

const unauthorizedResponse = (message) => {
  const error = new Error(message);
  error.statusCode = 401;
  throw error;
};

const conflictResponse = (message) => {
  const error = new Error(message);
  error.statusCode = 409;
  throw error;
};

const validationErrorResponse = (message) => {
  const error = new Error(message);
  error.statusCode = 422;
  throw error;
};

const tooManyRequestsResponse = (message) => {
  const error = new Error(message);
  error.statusCode = 429;
  throw error;
};

const serviceUnavailableResponse = (message) => {
  const error = new Error(message);
  error.statusCode = 503;
  throw error;
};

const internalServerErrorResponse = (message) => {
  const error = new Error(message);
  error.statusCode = 500;
  throw error;
};

export {
  badRequestResponse,
  notFoundResponse,
  forbiddenResponse,
  unauthorizedResponse,
  conflictResponse,
  validationErrorResponse,
  tooManyRequestsResponse,
  serviceUnavailableResponse,
  internalServerErrorResponse,
};
