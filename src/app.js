const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');
const logger = require('./utils/logger');

const authRoutes = require('./routes/auth.routes');
const productoRoutes = require('./routes/producto.routes');
const compraRoutes = require('./routes/compra.routes');

const app = express();
app.use(cors());
app.use(express.json());

app.use(morgan('dev'));

logger.info('App init');

app.get('/health', (_req, res) => res.json({ ok: true }));

// swagger
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/auth', authRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/compras', compraRoutes);

// manejo de errores
const { errorHandler, notFound } = require('./middleware/error.middleware');
app.use(notFound);
app.use(errorHandler);

module.exports = app;
