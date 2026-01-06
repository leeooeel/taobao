const express = require('express');
const router = express.Router();
const { 
  createProduct, 
  getAllProducts, 
  getProductById, 
  updateProduct, 
  deleteProduct,
  updateStock,
  getStock
} = require('../controllers/productController');

// 创建商品
router.post('/', createProduct);

// 获取所有商品
router.get('/', getAllProducts);

// 根据ID获取商品详情
router.get('/:id', getProductById);

// 更新商品信息
router.put('/:id', updateProduct);

// 删除商品
router.delete('/:id', deleteProduct);

// 更新商品库存
router.post('/stock/update', updateStock);

// 获取商品库存
router.get('/stock/:productId/:specId', getStock);

module.exports = router;
