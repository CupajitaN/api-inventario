const { body, validationResult } = require('express-validator');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  return res.status(400).json({
    message: 'Datos inválidos',
    errors: errors.array().map(e => ({ field: e.path, msg: e.msg })),
  });
};

// Auth
const registerRules = [
  body('nombre').trim().notEmpty().withMessage('nombre requerido'),
  body('correo').isEmail().withMessage('correo inválido'),
  body('contrasena').isLength({ min: 6 }).withMessage('contrasena min 6'),
  body('rol').optional().isIn(['ADMIN','CLIENTE']).withMessage('rol inválido'),
];

const loginRules = [
  body('correo').isEmail().withMessage('correo inválido'),
  body('contrasena').notEmpty().withMessage('contrasena requerida'),
];

// Producto
const productoCreateRules = [
  body('numeroLote').trim().notEmpty().withMessage('numeroLote requerido'),
  body('nombre').trim().notEmpty().withMessage('nombre requerido'),
  body('precio').isFloat({ gt: 0 }).withMessage('precio > 0'),
  body('cantidad').isInt({ min: 0 }).withMessage('cantidad >= 0'),
  body('fechaIngreso').isISO8601().withMessage('fechaIngreso ISO-8601'),
];

const productoUpdateRules = [
  body('numeroLote').optional().trim().notEmpty(),
  body('nombre').optional().trim().notEmpty(),
  body('precio').optional().isFloat({ gt: 0 }),
  body('cantidad').optional().isInt({ min: 0 }),
  body('fechaIngreso').optional().isISO8601(),
];

// Compras
const compraRules = [
  body('items').isArray({ min: 1 }).withMessage('items requerido'),
  body('items.*.productoId').isInt({ gt: 0 }).withMessage('productoId inválido'),
  body('items.*.cantidad').isInt({ gt: 0 }).withMessage('cantidad > 0'),
];

module.exports = {
  handleValidation,
  registerRules,
  loginRules,
  productoCreateRules,
  productoUpdateRules,
  compraRules,
};
