const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'Inventario API', version: '1.0.0' },
    servers: [{ url: 'http://localhost:3000' }],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
      },
      schemas: {
        Producto: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            numeroLote: { type: 'string' },
            nombre: { type: 'string' },
            precio: { type: 'number', format: 'float' },
            cantidad: { type: 'integer' },
            fechaIngreso: { type: 'string', format: 'date' }
          }
        },
        CompraDetalle: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            compraId: { type: 'integer' },
            productoId: { type: 'integer' },
            cantidad: { type: 'integer' },
            precioUnitario: { type: 'number', format: 'float' },
            Producto: { $ref: '#/components/schemas/Producto' }
          }
        },
        Compra: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            usuarioId: { type: 'integer' },
            fecha: { type: 'string', format: 'date-time' },
            total: { type: 'number', format: 'float' },
            CompraDetalles: {
              type: 'array',
              items: { $ref: '#/components/schemas/CompraDetalle' }
            },
            Usuario: {
              type: 'object',
              properties: {
                id: { type: 'integer' },
                nombre: { type: 'string' },
                correo: { type: 'string' }
              }
            }
          }
        }
      }
    }
  },
  apis: ['src/routes/*.js'],
};

module.exports = swaggerJSDoc(options);
