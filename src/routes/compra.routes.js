
const { Router } = require('express');
const { auth, isAdmin } = require('../middleware/auth.middleware');
const ctrl = require('../controllers/compra.controller');
const { compraRules, handleValidation } = require('../middleware/validate.middleware');
const router = Router();

router.post('/', auth, compraRules, handleValidation, ctrl.crearCompra);
router.get('/mis-compras', auth, ctrl.misCompras);
router.get('/:id', auth, ctrl.factura);
router.get('/', auth, isAdmin, ctrl.listarCompras);
router.get('/:id/plain', auth, ctrl.facturaPlana);

module.exports = router;
