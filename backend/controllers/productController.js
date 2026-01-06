const Product = require('../models/Product');

// 创建商品
const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json({ message: '商品创建成功', product });
  } catch (err) {
    res.status(400).json({ message: '商品创建失败', error: err.message });
  }
};

// 获取所有商品
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true });
    res.json({ products });
  } catch (err) {
    res.status(500).json({ message: '获取商品列表失败', error: err.message });
  }
};

// 根据ID获取商品详情
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product || !product.isActive) {
      return res.status(404).json({ message: '商品不存在' });
    }
    res.json({ product });
  } catch (err) {
    res.status(500).json({ message: '获取商品详情失败', error: err.message });
  }
};

// 更新商品信息
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: '商品不存在' });
    }
    
    // 更新商品信息
    Object.assign(product, req.body);
    product.updatedAt = Date.now();
    
    await product.save();
    res.json({ message: '商品更新成功', product });
  } catch (err) {
    res.status(400).json({ message: '商品更新失败', error: err.message });
  }
};

// 删除商品（软删除）
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: '商品不存在' });
    }
    
    // 软删除，将isActive设为false
    product.isActive = false;
    product.updatedAt = Date.now();
    
    await product.save();
    res.json({ message: '商品删除成功' });
  } catch (err) {
    res.status(500).json({ message: '商品删除失败', error: err.message });
  }
};

// 更新商品库存（使用原子操作防止超卖）
const updateStock = async (req, res) => {
  try {
    const { productId, specId, quantity, operation } = req.body;
    
    if (!productId || !specId || !quantity || !operation) {
      return res.status(400).json({ message: '缺少必要参数' });
    }
    
    if (quantity <= 0) {
      return res.status(400).json({ message: '数量必须大于0' });
    }
    
    // 使用MongoDB的原子操作更新库存
    let updateQuery;
    if (operation === 'increase') {
      // 增加库存
      updateQuery = {
        $inc: { 'specs.$.stock': quantity }
      };
    } else if (operation === 'decrease') {
      // 减少库存，使用$gte确保库存充足
      updateQuery = {
        $inc: { 'specs.$.stock': -quantity }
      };
    } else {
      return res.status(400).json({ message: '无效的操作类型' });
    }
    
    // 执行原子更新
    const updatedProduct = await Product.findOneAndUpdate(
      { 
        _id: productId, 
        'specs._id': specId,
        ...(operation === 'decrease' ? { 'specs.$.stock': { $gte: quantity } } : {})
      },
      updateQuery,
      { new: true, runValidators: true }
    );
    
    if (!updatedProduct) {
      if (operation === 'decrease') {
        return res.status(400).json({ message: '库存不足' });
      }
      return res.status(404).json({ message: '商品或规格不存在' });
    }
    
    // 查找更新后的规格
    const updatedSpec = updatedProduct.specs.find(spec => spec._id.toString() === specId);
    
    res.json({ 
      message: '库存更新成功', 
      stock: updatedSpec.stock 
    });
  } catch (err) {
    res.status(500).json({ message: '库存更新失败', error: err.message });
  }
};

// 获取商品库存
const getStock = async (req, res) => {
  try {
    const { productId, specId } = req.params;
    
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: '商品不存在' });
    }
    
    // 查找对应的规格
    const spec = product.specs.find(spec => spec._id.toString() === specId);
    if (!spec) {
      return res.status(404).json({ message: '商品规格不存在' });
    }
    
    res.json({ stock: spec.stock });
  } catch (err) {
    res.status(500).json({ message: '获取库存失败', error: err.message });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  updateStock,
  getStock
};
