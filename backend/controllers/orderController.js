const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const mongoose = require('mongoose');

// 生成订单号
const generateOrderNumber = () => {
  return 'ORD' + Date.now() + Math.floor(Math.random() * 1000).toString().padStart(3, '0');
};

// 创建订单
const createOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  
  try {
    const { shippingAddress, phone, paymentMethod, notes } = req.body;
    
    // 查找用户购物车
    const cart = await Cart.findOne({ user: req.user._id }).session(session);
    if (!cart || cart.items.length === 0) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ message: '购物车为空' });
    }
    
    // 验证库存并创建订单商品列表
    const orderItems = [];
    
    for (const item of cart.items) {
      // 查找商品并锁定（使用findOneAndUpdate来确保原子性）
      const product = await Product.findOneAndUpdate(
        { _id: item.product, 'specs._id': item.specId, 'specs.$.stock': { $gte: item.quantity } },
        { $inc: { 'specs.$.stock': -item.quantity } },
        { new: true, session }
      );
      
      if (!product) {
        await session.abortTransaction();
        session.endSession();
        return res.status(400).json({ message: `商品库存不足` });
      }
      
      // 查找更新后的规格信息
      const updatedSpec = product.specs.find(s => s._id.toString() === item.specId.toString());
      
      // 添加到订单商品列表
      orderItems.push({
        product: item.product,
        specId: item.specId,
        specName: item.specName,
        quantity: item.quantity,
        price: item.price,
        sku: item.sku
      });
    }
    
    // 创建订单
    const order = new Order({
      user: req.user._id,
      orderNumber: generateOrderNumber(),
      items: orderItems,
      totalAmount: cart.totalAmount,
      shippingAddress,
      phone,
      paymentMethod,
      paymentStatus: '未支付',
      orderStatus: '待处理',
      notes
    });
    
    await order.save({ session });
    
    // 清空购物车
    await Cart.updateOne({ user: req.user._id }, {
      items: [],
      totalAmount: 0,
      updatedAt: Date.now()
    }, { session });
    
    // 提交事务
    await session.commitTransaction();
    session.endSession();
    
    // 重新查询订单，包含商品详情
    const populatedOrder = await Order.findById(order._id).populate('items.product');
    
    res.status(201).json({ message: '订单创建成功', order: populatedOrder });
  } catch (err) {
    // 回滚事务
    await session.abortTransaction();
    session.endSession();
    console.error('订单创建失败:', err);
    res.status(500).json({ message: '订单创建失败', error: err.message });
  }
};

// 获取用户订单列表
const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }) 
      .sort({ createdAt: -1 })
      .populate('items.product');
    
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ message: '获取订单列表失败', error: err.message });
  }
};

// 根据订单号获取订单详情
const getOrderByNumber = async (req, res) => {
  try {
    const order = await Order.findOne({ 
      user: req.user._id, 
      orderNumber: req.params.orderNumber 
    }).populate('items.product');
    
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }
    
    res.json({ order });
  } catch (err) {
    res.status(500).json({ message: '获取订单详情失败', error: err.message });
  }
};

// 获取订单详情
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({ 
      user: req.user._id, 
      _id: req.params.id 
    }).populate('items.product');
    
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }
    
    res.json({ order });
  } catch (err) {
    res.status(500).json({ message: '获取订单详情失败', error: err.message });
  }
};

// 更新订单状态
const updateOrderStatus = async (req, res) => {
  try {
    const { orderId, orderStatus } = req.body;
    
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }
    
    // 更新订单状态
    order.orderStatus = orderStatus;
    order.updatedAt = Date.now();
    
    await order.save();
    
    res.json({ message: '订单状态更新成功', order });
  } catch (err) {
    res.status(500).json({ message: '订单状态更新失败', error: err.message });
  }
};

// 更新支付状态
const updatePaymentStatus = async (req, res) => {
  try {
    const { orderId, paymentStatus } = req.body;
    
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }
    
    // 更新支付状态
    order.paymentStatus = paymentStatus;
    // 如果支付成功，更新订单状态为待处理
    if (paymentStatus === '已支付') {
      order.orderStatus = '待处理';
    }
    order.updatedAt = Date.now();
    
    await order.save();
    
    res.json({ message: '支付状态更新成功', order });
  } catch (err) {
    res.status(500).json({ message: '支付状态更新失败', error: err.message });
  }
};

// 添加物流信息
const addShippingInfo = async (req, res) => {
  try {
    const { orderId, trackingNumber, deliveryCompany } = req.body;
    
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }
    
    // 更新物流信息
    order.trackingNumber = trackingNumber;
    order.deliveryCompany = deliveryCompany;
    order.orderStatus = '已发货';
    order.updatedAt = Date.now();
    
    await order.save();
    
    res.json({ message: '物流信息添加成功', order });
  } catch (err) {
    res.status(500).json({ message: '物流信息添加失败', error: err.message });
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getOrderByNumber,
  getOrderById,
  updateOrderStatus,
  updatePaymentStatus,
  addShippingInfo
};
