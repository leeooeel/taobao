const express = require('express');
const router = express.Router();
const { 
  createOrder, 
  getUserOrders, 
  getOrderByNumber, 
  getOrderById,
  updateOrderStatus,
  updatePaymentStatus,
  addShippingInfo
} = require('../controllers/orderController');
const { auth } = require('../middleware/auth');

// 所有订单路由都需要认证
router.use(auth);

// 创建订单
router.post('/', createOrder);

// 获取用户订单列表
router.get('/', getUserOrders);

// 根据订单号获取订单详情
router.get('/number/:orderNumber', getOrderByNumber);

// 根据ID获取订单详情
router.get('/:id', getOrderById);

// 更新订单状态
router.put('/status', updateOrderStatus);

// 更新支付状态
router.put('/payment', updatePaymentStatus);

// 添加物流信息
router.put('/shipping', addShippingInfo);

module.exports = router;
