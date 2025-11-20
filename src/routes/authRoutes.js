const express = require('express');
const router = express.Router();
const controller = require('../controllers/authController');

router.post('/session', controller.loginSession);
router.post('/jwt', controller.loginJwt);
router.get('/me', controller.checkState);

module.exports = router;