const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 基础认证中间件
const auth = async (req, res, next) => {
  try {
    // 从请求头获取token
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: '未提供认证token' });
    }
    
    // 验证token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 查找用户
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ message: '用户不存在' });
    }
    
    // 将用户信息添加到请求对象中
    req.user = user;
    req.token = token;
    
    next();
  } catch (err) {
    res.status(401).json({ message: '认证失败' });
  }
};

// 管理员权限验证中间件
const adminAuth = (req, res, next) => {
  try {
    if (req.user && req.user.role === 'admin') {
      next();
    } else {
      res.status(403).json({ message: '没有管理员权限' });
    }
  } catch (err) {
    res.status(403).json({ message: '权限验证失败' });
  }
};

module.exports = { auth, adminAuth };
