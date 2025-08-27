const logger = require('../utils/logger');

const notFound = (req, res, next) => {
  res.status(404).json({ message: `No encontrado: ${req.originalUrl}` });
};

const errorHandler = (err, req, res, _next) => {
  logger.error('Unhandled Error', { message: err.message, stack: err.stack });

  const status = err.statusCode || 500;
  const payload = {
    message: err.expose ? err.message : 'Error procesando la solicitud',
  };

  if (process.env.NODE_ENV !== 'production') {
    payload.detail = err.message;
  }

  res.status(status).json(payload);
};

module.exports = { notFound, errorHandler };
