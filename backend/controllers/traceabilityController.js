const Traceability = require('../models/Traceability');

// 生成唯一溯源码
const generateTraceCode = (productId) => {
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 8);
  const productPrefix = productId.toString().substring(0, 6);
  return `${productPrefix}-${timestamp}-${randomStr}`.toUpperCase();
};

// 生成溯源码
const generateTraceabilityCode = async (req, res) => {
  try {
    const { productId } = req.body;
    if (!productId) {
      return res.status(400).json({ message: '缺少商品ID' });
    }
    
    // 生成唯一溯源码
    const traceCode = generateTraceCode(productId);
    
    // 创建溯源记录
    const traceability = new Traceability({
      traceCode,
      productId,
      ...req.body
    });
    
    await traceability.save();
    
    res.status(201).json({ 
      message: '溯源码生成成功', 
      traceCode, 
      traceability 
    });
  } catch (err) {
    res.status(400).json({ message: '溯源码生成失败', error: err.message });
  }
};

// 根据溯源码查询溯源信息
const getTraceabilityByCode = async (req, res) => {
  try {
    const { traceCode } = req.params;
    if (!traceCode) {
      return res.status(400).json({ message: '缺少溯源码' });
    }
    
    const traceability = await Traceability.findOne({ traceCode, isActive: true }).populate('productId');
    
    if (!traceability) {
      return res.status(404).json({ message: '溯源信息不存在' });
    }
    
    res.json({ 
      message: '溯源信息查询成功', 
      traceability 
    });
  } catch (err) {
    res.status(500).json({ message: '溯源信息查询失败', error: err.message });
  }
};

// 更新溯源信息
const updateTraceability = async (req, res) => {
  try {
    const { traceCode } = req.params;
    
    const traceability = await Traceability.findOne({ traceCode, isActive: true });
    if (!traceability) {
      return res.status(404).json({ message: '溯源信息不存在' });
    }
    
    // 更新溯源信息
    Object.assign(traceability, req.body);
    traceability.updatedAt = Date.now();
    
    await traceability.save();
    
    res.json({ message: '溯源信息更新成功', traceability });
  } catch (err) {
    res.status(400).json({ message: '溯源信息更新失败', error: err.message });
  }
};

// 删除溯源信息（软删除）
const deleteTraceability = async (req, res) => {
  try {
    const { traceCode } = req.params;
    
    const traceability = await Traceability.findOne({ traceCode });
    if (!traceability) {
      return res.status(404).json({ message: '溯源信息不存在' });
    }
    
    // 软删除
    traceability.isActive = false;
    traceability.updatedAt = Date.now();
    
    await traceability.save();
    
    res.json({ message: '溯源信息删除成功' });
  } catch (err) {
    res.status(500).json({ message: '溯源信息删除失败', error: err.message });
  }
};

// 获取商品的所有溯源信息
const getProductTraceability = async (req, res) => {
  try {
    const { productId } = req.params;
    
    const traceabilities = await Traceability.find({ productId, isActive: true });
    
    res.json({ 
      message: '商品溯源信息查询成功', 
      traceabilities 
    });
  } catch (err) {
    res.status(500).json({ message: '商品溯源信息查询失败', error: err.message });
  }
};

module.exports = {
  generateTraceabilityCode,
  getTraceabilityByCode,
  updateTraceability,
  deleteTraceability,
  getProductTraceability
};
