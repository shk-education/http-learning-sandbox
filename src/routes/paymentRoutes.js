const express = require('express');
const router = express.Router();
const controller = require('../controllers/paymentController');
const delayResponse = require('../middlewares/delayResponse');

// 連打実験のために意図的に遅延を入れる
router.post('/purchase/bad', delayResponse(2000), controller.purchaseBad);
router.post('/purchase/good', delayResponse(2000), controller.purchaseGood);

module.exports = router;