const User = require('../models/User');
const jwt = require('jsonwebtoken');

// 生成JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

// 用户注册
const registerUser = async (req, res) => {
  try {
    const { username, email, password, phone, address } = req.body;
    
    // 检查用户是否已存在
    const existingUser = await User.findOne({ $or: [{ email }, { username }, { phone }] });
    if (existingUser) {
      return res.status(400).json({ message: '用户已存在' });
    }
    
    // 创建新用户
    const user = new User({
      username,
      email,
      password,
      phone,
      address
    });
    
    await user.save();
    
    // 生成token
    const token = generateToken(user._id);
    
    res.status(201).json({
      message: '注册成功',
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: '注册失败', error: err.message });
  }
};

// 邮箱登录
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // 查找用户
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: '邮箱或密码错误' });
    }
    
    // 验证密码
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: '邮箱或密码错误' });
    }
    
    // 生成token
    const token = generateToken(user._id);
    
    res.json({
      message: '登录成功',
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: '登录失败', error: err.message });
  }
};

// 手机号登录
const loginUserByPhone = async (req, res) => {
  try {
    const { phone, password } = req.body;
    
    // 查找用户
    const user = await User.findOne({ phone });
    if (!user) {
      return res.status(401).json({ message: '手机号或密码错误' });
    }
    
    // 验证密码
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: '手机号或密码错误' });
    }
    
    // 生成token
    const token = generateToken(user._id);
    
    res.json({
      message: '登录成功',
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: '登录失败', error: err.message });
  }
};

// 根据消费金额更新会员等级
const updateMembershipLevel = (totalSpent) => {
  if (totalSpent >= 5000) {
    return 'platinum'; // 铂金会员
  } else if (totalSpent >= 2000) {
    return 'gold'; // 黄金会员
  } else {
    return 'silver'; // 白银会员
  }
};

// 获取当前用户信息
const getCurrentUser = async (req, res) => {
  try {
    res.json({
      user: {
        _id: req.user._id,
        username: req.user.username,
        email: req.user.email,
        phone: req.user.phone,
        address: req.user.address,
        role: req.user.role,
        membershipLevel: req.user.membershipLevel,
        totalSpent: req.user.totalSpent,
        points: req.user.points
      }
    });
  } catch (err) {
    res.status(500).json({ message: '获取用户信息失败', error: err.message });
  }
};

// 更新用户积分
const updateUserPoints = async (req, res) => {
  try {
    const { amount, type, reason } = req.body;
    if (!amount || !type) {
      return res.status(400).json({ message: '缺少必要参数' });
    }
    
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    // 更新积分
    if (type === 'earned') {
      user.points += amount;
    } else if (type === 'spent') {
      if (user.points < amount) {
        return res.status(400).json({ message: '积分不足' });
      }
      user.points -= amount;
    } else {
      return res.status(400).json({ message: '无效的积分操作类型' });
    }
    
    // 添加积分历史记录
    user.pointsHistory.push({
      type,
      amount,
      reason
    });
    
    await user.save();
    
    res.json({
      message: '积分更新成功',
      points: user.points,
      pointsHistory: user.pointsHistory
    });
  } catch (err) {
    res.status(500).json({ message: '积分更新失败', error: err.message });
  }
};

// 获取积分明细
const getPointsHistory = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    res.json({
      points: user.points,
      pointsHistory: user.pointsHistory
    });
  } catch (err) {
    res.status(500).json({ message: '获取积分明细失败', error: err.message });
  }
};

// 根据消费金额更新会员等级和积分
const updateUserMembership = async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: '消费金额必须大于0' });
    }
    
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    // 更新总消费金额
    user.totalSpent += amount;
    
    // 更新会员等级
    const newLevel = updateMembershipLevel(user.totalSpent);
    user.membershipLevel = newLevel;
    
    // 消费积分规则：每消费1元获得1积分
    const earnedPoints = Math.floor(amount);
    user.points += earnedPoints;
    
    // 添加积分历史记录
    user.pointsHistory.push({
      type: 'earned',
      amount: earnedPoints,
      reason: `消费获得积分: ${amount}元`
    });
    
    await user.save();
    
    res.json({
      message: '会员信息更新成功',
      membershipLevel: user.membershipLevel,
      totalSpent: user.totalSpent,
      points: user.points
    });
  } catch (err) {
    res.status(500).json({ message: '会员信息更新失败', error: err.message });
  }
};

// 更新用户信息
const updateUser = async (req, res) => {
  try {
    const { username, phone, address } = req.body;
    
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    // 更新用户信息
    user.username = username || user.username;
    user.phone = phone || user.phone;
    user.address = address || user.address;
    user.updatedAt = Date.now();
    
    await user.save();
    
    res.json({
      message: '更新成功',
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: '更新失败', error: err.message });
  }
};

// 获取用户列表（管理员）
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: '获取用户列表失败', error: err.message });
  }
};

// 更新用户角色（管理员）
const updateUserRole = async (req, res) => {
  try {
    const { userId, role } = req.body;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    // 更新角色
    user.role = role;
    user.updatedAt = Date.now();
    
    await user.save();
    
    res.json({ message: '角色更新成功', user: { ...user._doc, password: undefined } });
  } catch (err) {
    res.status(500).json({ message: '更新角色失败', error: err.message });
  }
};

// 删除用户（管理员）
const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    await user.deleteOne();
    
    res.json({ message: '用户删除成功' });
  } catch (err) {
    res.status(500).json({ message: '删除用户失败', error: err.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  loginUserByPhone,
  getCurrentUser,
  updateUser,
  getUsers,
  updateUserRole,
  deleteUser
};
