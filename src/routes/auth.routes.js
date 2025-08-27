
const { Router } = require('express');
const ctrl = require('../controllers/auth.controller');
const { registerRules, loginRules, handleValidation } = require('../middleware/validate.middleware');
const router = Router();

router.post('/register', registerRules, handleValidation, ctrl.register);
router.post('/login',    loginRules,    handleValidation, ctrl.login);

module.exports = router;
