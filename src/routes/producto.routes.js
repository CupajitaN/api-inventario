const { Router } = require('express');
const { auth, isAdmin } = require('../middleware/auth.middleware');
const ctrl = require('../controllers/producto.controller');
const { productoCreateRules, productoUpdateRules, handleValidation } = require('../middleware/validate.middleware');
const router = Router();

router.get('/', auth, ctrl.listar);
router.get('/:id', auth, ctrl.obtener);
router.post('/', auth, isAdmin, productoCreateRules, handleValidation, ctrl.crear);
router.put('/:id', auth, isAdmin, productoUpdateRules, handleValidation, ctrl.actualizar);
router.delete('/:id', auth, isAdmin, ctrl.eliminar);

module.exports = router;
