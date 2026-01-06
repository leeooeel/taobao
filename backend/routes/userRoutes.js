const express = require('express');
const router = express.Router();
const { registerUser, loginUser, loginUserByPhone, getCurrentUser, updateUser, getUsers, updateUserRole, deleteUser } = require('../controllers/userController');
const { auth, adminAuth } = require('../middleware/auth');

// 用户注册
router.post('/register', registerUser);

// 邮箱登录
router.post('/login', loginUser);

// 手机号登录
router.post('/login/phone', loginUserByPhone);

// 获取当前用户信息（需要认证）
router.get('/me', auth, getCurrentUser);

// 更新用户信息（需要认证）
router.put('/me', auth, updateUser);

// 管理员路由

// 获取用户列表（需要管理员权限）
router.get('/', auth, adminAuth, getUsers);

// 更新用户角色（需要管理员权限）
router.put('/role', auth, adminAuth, updateUserRole);

// 删除用户（需要管理员权限）
router.delete('/:userId', auth, adminAuth, deleteUser);

module.exports = router;
