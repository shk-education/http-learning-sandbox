const express = require('express');
const router = express.Router();
const controller = require('../controllers/demoController');
const delayResponse = require('../middlewares/delayResponse');
const basicAuth = require('../middlewares/basicAuth');

router.get('/status/:code', controller.getStatus);
// 3秒遅延させるミドルウェアを適用
router.get('/slow', delayResponse(3000), controller.getSlowResponse);
// Basic認証で守られたルート
router.get('/secret', basicAuth, (req, res) => {
    res.json({ message: 'Basic認証成功！秘密のデータです。' });
});

module.exports = router;