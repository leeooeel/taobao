const express = require('express');
const router = express.Router();
const {
  generateTraceabilityCode,
  getTraceabilityByCode,
  updateTraceability,
  deleteTraceability,
  getProductTraceability
} = require('../controllers/traceabilityController');

// 生成溯源码
router.post('/', generateTraceabilityCode);

// 根据溯源码查询溯源信息
router.get('/:traceCode', getTraceabilityByCode);

// 更新溯源信息
router.put('/:traceCode', updateTraceability);

// 删除溯源信息
router.delete('/:traceCode', deleteTraceability);

// 获取商品的所有溯源信息
router.get('/product/:productId', getProductTraceability);

module.exports = router;
