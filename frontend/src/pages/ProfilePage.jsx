import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { userAPI, orderAPI, addressAPI, favoriteAPI } from '../services/api';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('info');
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEditForm, setShowEditForm] = useState(false);

  // 模拟用户数据
  const mockUser = {
    _id: '1',
    username: '猕猴桃爱好者',
    email: 'kiwi@example.com',
    phone: '13800138000',
    avatar: 'https://ui-avatars.com/api/?name=猕猴桃爱好者&background=random',
    createdAt: '2024-01-01'
  };

  // 模拟订单数据
  const mockOrders = [
    {
      _id: 'order1',
      orderNumber: 'ORD202401010001',
      status: 'shipped',
      totalAmount: 128.00,
      createdAt: '2024-01-15',
      products: [
        {
          _id: '1',
          name: '新西兰进口绿心猕猴桃',
          image: 'https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=220&h=220&fit=crop&bg=ffffff',
          quantity: 1,
          price: 128.00
        }
      ]
    },
    {
      _id: 'order2',
      orderNumber: 'ORD202401010002',
      status: 'delivered',
      totalAmount: 29.90,
      createdAt: '2024-01-10',
      products: [
        {
          _id: '2',
          name: '陕西徐香绿心猕猴桃',
          image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=220&h=220&fit=crop&bg=ffffff',
          quantity: 1,
          price: 29.90
        }
      ]
    }
  ];

  // 模拟收货地址数据
  const mockAddresses = [
    {
      _id: 'addr1',
      name: '张三',
      phone: '13800138000',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '建国路88号',
      isDefault: true
    },
    {
      _id: 'addr2',
      name: '李四',
      phone: '13900139000',
      province: '上海市',
      city: '上海市',
      district: '浦东新区',
      detail: '陆家嘴环路1000号',
      isDefault: false
    }
  ];

  // 模拟收藏夹数据
  const mockFavorites = [
    {
      _id: 'fav1',
      product: {
        _id: '3',
        name: '贵州红心猕猴桃',
        image: 'https://images.unsplash.com/photo-1575543115067-3594920dc077?w=220&h=220&fit=crop&bg=ffffff',
        price: 45.90,
        rating: 4.6
      }
    },
    {
      _id: 'fav2',
      product: {
        _id: '4',
        name: '四川黄心猕猴桃',
        image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=220&h=220&fit=crop&bg=ffffff',
        price: 35.90,
        rating: 4.5
      }
    }
  ];

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      try {
        // 模拟API调用
        // const userResponse = await userAPI.getProfile();
        // const ordersResponse = await orderAPI.getByUserId();
        // const addressesResponse = await addressAPI.getByUserId();
        // const favoritesResponse = await favoriteAPI.getByUserId();
        
        // setUser(userResponse.data);
        // setOrders(ordersResponse.data);
        // setAddresses(addressesResponse.data);
        // setFavorites(favoritesResponse.data);
        
        setUser(mockUser);
        setOrders(mockOrders);
        setAddresses(mockAddresses);
        setFavorites(mockFavorites);
      } catch (err) {
        // console.error('获取用户数据失败:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const getOrderStatusText = (status) => {
    const statusMap = {
      pending: '待付款',
      processing: '处理中',
      shipped: '已发货',
      delivered: '已送达',
      cancelled: '已取消'
    };
    return statusMap[status] || status;
  };

  if (loading) {
    return <div className="container mx-auto py-8">加载中...</div>;
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8 text-center text-text-primary animate-fade-in">
        个人中心
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* 侧边栏 */}
        <div className="lg:col-span-1">
          <div className="bg-surface-color rounded-xl shadow-sm p-6 animate-fade-in">
            {/* 用户信息卡片 */}
            <div className="text-center mb-6">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <img
                  src={user.avatar}
                  alt={user.username}
                  loading="lazy"
                  className="w-full h-full rounded-full object-cover border-4 border-surface-color shadow-sm"
                />
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary-color text-white rounded-full flex items-center justify-center hover:bg-primary-hover transition-colors shadow-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
              </div>
              <h3 className="text-xl font-semibold text-text-primary">{user.username}</h3>
              <p className="text-text-secondary text-sm">{user.email}</p>
            </div>

            {/* 导航菜单 */}
            <nav className="space-y-2">
              {[
                { id: 'info', label: '个人信息', icon: 'user' },
                { id: 'orders', label: '我的订单', icon: 'package' },
                { id: 'addresses', label: '收货地址', icon: 'map-marker' },
                { id: 'favorites', label: '我的收藏', icon: 'heart' },
                { id: 'settings', label: '账户设置', icon: 'settings' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-3 w-full px-4 py-3 rounded-lg transition-colors ${activeTab === item.id
                    ? 'bg-primary-color/10 text-primary-color font-medium'
                    : 'text-text-primary hover:bg-border-color/20'}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon === 'user' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />}
                    {item.icon === 'package' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />}
                    {item.icon === 'map-marker' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />}
                    {item.icon === 'heart' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />}
                    {item.icon === 'settings' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />}
                  </svg>
                  <span>{item.label}</span>
                </button>
              ))}

              {/* 退出登录按钮 */}
              <button className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors mt-4">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>退出登录</span>
              </button>
            </nav>
          </div>
        </div>

        {/* 主内容区 */}
        <div className="lg:col-span-3">
          {/* 个人信息 */}
          {activeTab === 'info' && (
            <div className="bg-surface-color rounded-xl shadow-sm p-8 animate-fade-in">
              <h2 className="text-2xl font-bold mb-6 text-text-primary">个人信息</h2>

              {!showEditForm ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1">用户名</label>
                      <div className="text-lg font-medium text-text-primary">{user.username}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1">邮箱</label>
                      <div className="text-lg font-medium text-text-primary">{user.email}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1">手机号</label>
                      <div className="text-lg font-medium text-text-primary">{user.phone}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1">注册时间</label>
                      <div className="text-lg font-medium text-text-primary">{user.createdAt}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowEditForm(true)}
                    className="px-5 py-2.5 bg-primary-color text-white rounded-lg hover:bg-primary-hover transition-colors"
                  >
                    编辑信息
                  </button>
                </div>
              ) : (
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">用户名</label>
                      <input
                        type="text"
                        defaultValue={user.username}
                        className="w-full px-4 py-3 border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">邮箱</label>
                      <input
                        type="email"
                        defaultValue={user.email}
                        className="w-full px-4 py-3 border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">手机号</label>
                      <input
                        type="tel"
                        defaultValue={user.phone}
                        className="w-full px-4 py-3 border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-primary-color text-white rounded-lg hover:bg-primary-hover transition-colors"
                    >
                      保存更改
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowEditForm(false)}
                      className="px-5 py-2.5 border border-border-color text-text-primary rounded-lg hover:bg-border-color/20 transition-colors"
                    >
                      取消
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* 我的订单 */}
          {activeTab === 'orders' && (
            <div className="bg-surface-color rounded-xl shadow-sm p-8 animate-fade-in">
              <h2 className="text-2xl font-bold mb-6 text-text-primary">我的订单</h2>

              {orders.length === 0 ? (
                <div className="text-center py-10 text-text-secondary">
                  <div className="mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p className="mb-4">暂无订单</p>
                  <Link
                    to="/"
                    className="inline-block px-5 py-2.5 bg-primary-color text-white rounded-lg hover:bg-primary-hover transition-colors"
                  >
                    去购物
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div key={order._id} className="border border-border-color rounded-lg overflow-hidden">
                      <div className="bg-border-color/20 px-6 py-4 flex justify-between items-center">
                        <div>
                          <h3 className="font-semibold text-text-primary">订单号：{order.orderNumber}</h3>
                          <p className="text-sm text-text-secondary">下单时间：{order.createdAt}</p>
                        </div>
                        <div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${order.status === 'delivered' ? 'bg-green-100 text-green-600' : order.status === 'shipped' ? 'bg-blue-100 text-blue-600' : 'bg-yellow-100 text-yellow-600'}`}>
                            {getOrderStatusText(order.status)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        {order.products.map((product, index) => (
                          <div key={index} className="flex gap-4 mb-4 last:mb-0 pb-4 last:pb-0 border-b border-border-color/30 last:border-b-0">
                            <Link to={`/product/${product._id}`} className="w-24 h-24 bg-border-color/20 rounded-lg overflow-hidden">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            </Link>
                            <div className="flex-1">
                              <Link to={`/product/${product._id}`} className="font-medium hover:text-primary-color transition-colors text-text-primary">
                                {product.name}
                              </Link>
                              <div className="flex justify-between items-end mt-2">
                                <div className="text-text-primary font-medium">¥{product.price}</div>
                                <div className="text-text-secondary">x{product.quantity}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="bg-border-color/20 px-6 py-4 flex justify-between items-center">
                        <div className="text-right">
                          <div className="text-sm text-text-secondary">合计：</div>
                          <div className="text-xl font-bold text-text-primary">¥{order.totalAmount}</div>
                        </div>
                        <div className="flex gap-2">
                          <button className="px-4 py-2 text-sm border border-border-color rounded-lg hover:bg-border-color/20 transition-colors">
                            查看详情
                          </button>
                          {order.status === 'pending' && (
                            <button className="px-4 py-2 text-sm bg-primary-color text-white rounded-lg hover:bg-primary-hover transition-colors">
                              立即付款
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 收货地址 */}
          {activeTab === 'addresses' && (
            <div className="bg-surface-color rounded-xl shadow-sm p-8 animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-text-primary">收货地址</h2>
                <button className="px-5 py-2.5 bg-primary-color text-white rounded-lg hover:bg-primary-hover transition-colors">
                  添加地址
                </button>
              </div>

              {addresses.length === 0 ? (
                <div className="text-center py-10 text-text-secondary">
                  <div className="mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  </div>
                  <p className="mb-4">暂无收货地址</p>
                  <button className="px-5 py-2.5 bg-primary-color text-white rounded-lg hover:bg-primary-hover transition-colors">
                    添加地址
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {addresses.map((address) => (
                    <div key={address._id} className={`border rounded-lg p-6 relative ${address.isDefault ? 'border-primary-color bg-primary-color/10' : 'border-border-color'}`}>
                      {address.isDefault && (
                        <div className="absolute top-0 right-0 bg-primary-color text-white text-xs px-2 py-1 rounded-bl">
                          默认
                        </div>
                      )}
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-medium text-text-primary">{address.name}</h4>
                          <p className="text-text-secondary text-sm">{address.phone}</p>
                        </div>
                        <div className="flex gap-2">
                          <button className="text-sm text-text-secondary hover:text-primary-color transition-colors">
                            编辑
                          </button>
                          <button className="text-sm text-red-500 hover:text-red-700 transition-colors">
                            删除
                          </button>
                        </div>
                      </div>
                      <p className="text-text-primary">
                        {address.province}{address.city}{address.district}{address.detail}
                      </p>
                      {!address.isDefault && (
                        <button className="mt-4 text-sm text-primary-color hover:bg-primary-color/10 px-2 py-1 rounded transition-colors">
                          设置为默认地址
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 我的收藏 */}
          {activeTab === 'favorites' && (
            <div className="bg-surface-color rounded-xl shadow-sm p-8 animate-fade-in">
              <h2 className="text-2xl font-bold mb-6 text-text-primary">我的收藏</h2>

              {favorites.length === 0 ? (
                <div className="text-center py-10 text-text-secondary">
                  <div className="mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <p className="mb-4">暂无收藏商品</p>
                  <Link
                    to="/"
                    className="inline-block px-5 py-2.5 bg-primary-color text-white rounded-lg hover:bg-primary-hover transition-colors"
                  >
                    去购物
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {favorites.map((favorite) => (
                    <div key={favorite._id} className="bg-surface-color rounded-xl border border-border-color overflow-hidden transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                      <div className="relative">
                        <Link to={`/product/${favorite.product._id}`} className="block h-48 bg-border-color/20">
                          <img
                            src={favorite.product.image}
                            alt={favorite.product.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-red-50 transition-colors">
                          <svg className="w-4 h-4 text-red-500" fill="currentColor" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </button>
                      </div>
                      
                      <div className="p-4">
                        <Link to={`/product/${favorite.product._id}`} className="font-medium hover:text-primary-color transition-colors line-clamp-2 h-12 text-text-primary">
                          {favorite.product.name}
                        </Link>
                        <div className="flex items-center justify-between mt-4">
                          <div className="text-lg font-bold text-text-primary">¥{favorite.product.price}</div>
                          <div className="flex items-center text-yellow-500 text-sm">
                            <span className="mr-1">★</span>
                            <span>{favorite.product.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 账户设置 */}
          {activeTab === 'settings' && (
            <div className="bg-surface-color rounded-xl shadow-sm p-8 animate-fade-in">
              <h2 className="text-2xl font-bold mb-6 text-text-primary">账户设置</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-text-primary">密码设置</h3>
                  <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">原密码</label>
                        <input
                          type="password"
                          className="w-full px-4 py-3 border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
                          placeholder="请输入原密码"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">新密码</label>
                        <input
                          type="password"
                          className="w-full px-4 py-3 border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
                          placeholder="请输入新密码"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">确认新密码</label>
                        <input
                          type="password"
                          className="w-full px-4 py-3 border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
                          placeholder="请确认新密码"
                        />
                      </div>
                    </div>
                    <button className="px-5 py-2.5 bg-primary-color text-white rounded-lg hover:bg-primary-hover transition-colors">
                      保存密码
                    </button>
                  </form>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4 text-text-primary">通知设置</h3>
                  <div className="space-y-4">
                    {[
                      { id: 'order-notify', label: '订单状态通知', checked: true },
                      { id: 'promotion-notify', label: '促销活动通知', checked: true },
                      { id: 'review-notify', label: '评价提醒', checked: false },
                      { id: 'inventory-notify', label: '库存更新通知', checked: true }
                    ].map((item) => (
                      <div key={item.id} className="flex items-center justify-between">
                        <label className="flex items-center space-x-3">
                          <input
                              type="checkbox"
                              checked={item.checked}
                              className="w-5 h-5 text-primary-color border-border-color rounded focus:ring-primary-color"
                            />
                          <span className="text-text-primary">{item.label}</span>
                        </label>
                      </div>
                    ))}
                    <button className="px-5 py-2.5 bg-primary-color text-white rounded-lg hover:bg-primary-hover transition-colors">
                      保存设置
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;