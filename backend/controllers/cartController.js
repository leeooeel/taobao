const Cart = require('../models/Cart');
const Product = require('../models/Product');

// 获取用户购物车
const getUserCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart) {
      // 如果购物车不存在，创建一个新的空购物车
      const newCart = new Cart({ user: req.user._id, items: [], totalAmount: 0 });
      await newCart.save();
      return res.json({ cart: newCart });
    }
    res.json({ cart });
  } catch (err) {
    res.status(500).json({ message: '获取购物车失败', error: err.message });
  }
};

// 添加商品到购物车
const addToCart = async (req, res) => {
  try {
    const { productId, specId, quantity } = req.body;
    
    // 验证商品是否存在
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: '商品不存在' });
    }
    
    // 验证商品规格是否存在
    const spec = product.specs.find(s => s._id.toString() === specId);
    if (!spec) {
      return res.status(404).json({ message: '商品规格不存在' });
    }
    
    // 验证库存是否充足
    if (spec.stock < quantity) {
      return res.status(400).json({ message: '库存不足' });
    }
    
    // 查找用户购物车
    let cart = await Cart.findOne({ user: req.user._id });
    
    if (!cart) {
      // 如果购物车不存在，创建一个新购物车
      cart = new Cart({ user: req.user._id, items: [], totalAmount: 0 });
    }
    
    // 检查商品是否已在购物车中
    const existingItemIndex = cart.items.findIndex(item => 
      item.product.toString() === productId && item.specId.toString() === specId
    );
    
    if (existingItemIndex !== -1) {
      // 如果商品已存在，更新数量
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // 如果商品不存在，添加新商品
      cart.items.push({
        product: productId,
        specId,
        specName: spec.name,
        quantity,
        price: spec.price,
        sku: spec.sku
      });
    }
    
    // 更新购物车总金额
    cart.totalAmount = cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    cart.updatedAt = Date.now();
    
    await cart.save();
    
    // 重新查询购物车，包含商品详情
    const populatedCart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    
    res.json({ message: '商品添加到购物车成功', cart: populatedCart });
  } catch (err) {
    res.status(500).json({ message: '添加商品到购物车失败', error: err.message });
  }
};

// 更新购物车商品数量
const updateCartItem = async (req, res) => {
  try {
    const { itemId, quantity } = req.body;
    
    // 查找用户购物车
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ message: '购物车不存在' });
    }
    
    // 查找商品在购物车中的索引
    const itemIndex = cart.items.findIndex(item => item._id.toString() === itemId);
    if (itemIndex === -1) {
      return res.status(404).json({ message: '购物车商品不存在' });
    }
    
    // 更新商品数量
    cart.items[itemIndex].quantity = quantity;
    
    // 如果数量为0，移除商品
    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    }
    
    // 更新购物车总金额
    cart.totalAmount = cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    cart.updatedAt = Date.now();
    
    await cart.save();
    
    // 重新查询购物车，包含商品详情
    const populatedCart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    
    res.json({ message: '购物车商品更新成功', cart: populatedCart });
  } catch (err) {
    res.status(500).json({ message: '更新购物车商品失败', error: err.message });
  }
};

// 从购物车中移除商品
const removeFromCart = async (req, res) => {
  try {
    const { itemId } = req.body;
    
    // 查找用户购物车
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ message: '购物车不存在' });
    }
    
    // 过滤掉要移除的商品
    cart.items = cart.items.filter(item => item._id.toString() !== itemId);
    
    // 更新购物车总金额
    cart.totalAmount = cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    cart.updatedAt = Date.now();
    
    await cart.save();
    
    // 重新查询购物车，包含商品详情
    const populatedCart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    
    res.json({ message: '商品从购物车移除成功', cart: populatedCart });
  } catch (err) {
    res.status(500).json({ message: '移除购物车商品失败', error: err.message });
  }
};

// 清空购物车
const clearCart = async (req, res) => {
  try {
    // 查找用户购物车
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ message: '购物车不存在' });
    }
    
    // 清空购物车
    cart.items = [];
    cart.totalAmount = 0;
    cart.updatedAt = Date.now();
    
    await cart.save();
    
    res.json({ message: '购物车清空成功', cart });
  } catch (err) {
    res.status(500).json({ message: '清空购物车失败', error: err.message });
  }
};

module.exports = {
  getUserCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};
