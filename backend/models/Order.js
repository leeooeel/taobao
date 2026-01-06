const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  orderNumber: {
    type: String,
    required: true,
    unique: true
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    specId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    specName: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    sku: {
      type: String,
      required: true
    }
  }],
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  shippingAddress: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  paymentMethod: {
    type: String,
    required: true,
    enum: ['微信支付', '支付宝', '银行卡']
  },
  paymentStatus: {
    type: String,
    required: true,
    default: '未支付',
    enum: ['未支付', '已支付', '支付失败', '退款中', '已退款']
  },
  orderStatus: {
    type: String,
    required: true,
    default: '待处理',
    enum: ['待处理', '已发货', '运输中', '已完成', '已取消']
  },
  trackingNumber: {
    type: String,
    trim: true
  },
  deliveryCompany: {
    type: String,
    trim: true
  },
  notes: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Order', OrderSchema);
