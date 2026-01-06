const express = require('express');
const router = express.Router();
const { 
  getUserCart, 
  addToCart, 
  updateCartItem, 
  removeFromCart,
  clearCart
} = require('../controllers/cartController');
const { auth } = require('../middleware/auth');

// 所有购物车路由都需要认证
router.use(auth);

// 获取用户购物车
router.get('/', getUserCart);

// 添加商品到购物车
router.post('/add', addToCart);

// 更新购物车商品数量
router.put('/update', updateCartItem);

// 从购物车中移除商品
router.delete('/remove', removeFromCart);

// 清空购物车
router.delete('/clear', clearCart);

module.exports = router;
