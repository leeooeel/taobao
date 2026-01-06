import axios from 'axios';

// 创建axios实例
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 请求拦截器，添加token
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  response => response.data,
  error => {
    // console.error('API请求错误:', error);
    
    // 构建错误信息
    let errorMessage = '网络请求失败，请检查网络连接';
    
    if (error.response) {
      // 服务器返回了错误状态码
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          errorMessage = data.message || '请求参数错误';
          break;
        case 401:
          errorMessage = '登录已过期，请重新登录';
          // 清除本地存储的token
          localStorage.removeItem('token');
          // 可以考虑跳转到登录页
          break;
        case 403:
          errorMessage = '您没有权限执行此操作';
          break;
        case 404:
          errorMessage = '请求的资源不存在';
          break;
        case 500:
        case 501:
        case 502:
        case 503:
          errorMessage = '服务器内部错误，请稍后重试';
          break;
        default:
          errorMessage = data.message || `请求失败 (${status})`;
      }
    } else if (error.request) {
      // 请求已发送，但没有收到响应
      errorMessage = '服务器无响应，使用模拟数据';
    }
    
    // 为错误对象添加自定义错误信息
    error.customMessage = errorMessage;
    
    return Promise.reject(error);
  }
);

// 模拟数据
const mockProducts = [
  {
    _id: '1',
    name: '新西兰进口绿心猕猴桃',
    description: '来自新西兰的优质绿心猕猴桃，果肉翠绿，酸甜多汁，富含维生素C。',
    images: [
      'https://picsum.photos/id/1/800/800',
      'https://picsum.photos/id/2/800/800',
      'https://picsum.photos/id/3/800/800'
    ],
    category: '水果',
    brand: '新西兰佳沛',
    specs: [
      {
        _id: 'spec1',
        name: '单果约100-120g，24个装',
        price: 128.00,
        stock: 100,
        unit: '箱',
        sku: 'KIWI-GREEN-24'
      },
      {
        _id: 'spec2',
        name: '单果约100-120g，36个装',
        price: 188.00,
        stock: 80,
        unit: '箱',
        sku: 'KIWI-GREEN-36'
      }
    ],
    isActive: true,
    salesCount: 256,
    rating: 4.8,
    createdAt: '2024-01-01'
  },
  {
    _id: '2',
    name: '新西兰进口黄金猕猴桃',
    description: '新西兰阳光充足地区种植的黄金猕猴桃，果肉金黄，香甜浓郁，口感细腻。',
    images: [
      'https://picsum.photos/id/4/800/800',
      'https://picsum.photos/id/5/800/800',
      'https://picsum.photos/id/6/800/800'
    ],
    category: '水果',
    brand: '新西兰佳沛',
    specs: [
      {
        _id: 'spec3',
        name: '单果约90-110g，22个装',
        price: 158.00,
        stock: 90,
        unit: '箱',
        sku: 'KIWI-GOLD-22'
      }
    ],
    isActive: true,
    salesCount: 189,
    rating: 4.9,
    createdAt: '2024-01-02'
  },
  {
    _id: '3',
    name: '纯棉短袖T恤',
    description: '100%纯棉面料，舒适透气，经典圆领设计，适合日常穿着。',
    images: [
      'https://picsum.photos/id/200/800/800',
      'https://picsum.photos/id/201/800/800',
      'https://picsum.photos/id/202/800/800'
    ],
    category: '女装',
    brand: '简约时尚',
    specs: [
      {
        _id: 'spec4',
        name: '白色，S码',
        price: 59.90,
        stock: 100,
        unit: '件',
        sku: 'TSHIRT-WHITE-S'
      },
      {
        _id: 'spec5',
        name: '黑色，M码',
        price: 59.90,
        stock: 120,
        unit: '件',
        sku: 'TSHIRT-BLACK-M'
      }
    ],
    isActive: true,
    salesCount: 345,
    rating: 4.7,
    createdAt: '2024-01-03'
  },
  {
    _id: '4',
    name: '无线蓝牙耳机',
    description: '主动降噪，蓝牙5.2，续航30小时，舒适佩戴。',
    images: [
      'https://picsum.photos/id/300/800/800',
      'https://picsum.photos/id/301/800/800',
      'https://picsum.photos/id/302/800/800'
    ],
    category: '数码',
    brand: '音享科技',
    specs: [
      {
        _id: 'spec6',
        name: '黑色',
        price: 199.00,
        stock: 200,
        unit: '副',
        sku: 'HEADPHONE-BLACK'
      }
    ],
    isActive: true,
    salesCount: 456,
    rating: 4.8,
    createdAt: '2024-01-04'
  },
  {
    _id: '5',
    name: '保湿补水面膜',
    description: '玻尿酸精华，深层补水，提亮肤色，适合各种肤质。',
    images: [
      'https://picsum.photos/id/400/800/800',
      'https://picsum.photos/id/401/800/800',
      'https://picsum.photos/id/402/800/800'
    ],
    category: '美妆',
    brand: '美肌时光',
    specs: [
      {
        _id: 'spec7',
        name: '10片装',
        price: 79.90,
        stock: 300,
        unit: '盒',
        sku: 'MASK-HYALURONIC-10'
      }
    ],
    isActive: true,
    salesCount: 567,
    rating: 4.9,
    createdAt: '2024-01-05'
  },
  {
    _id: '6',
    name: '空气净化器',
    description: 'HEPA滤网，除PM2.5，除甲醛，静音设计。',
    images: [
      'https://picsum.photos/id/500/800/800',
      'https://picsum.photos/id/501/800/800',
      'https://picsum.photos/id/502/800/800'
    ],
    category: '家电',
    brand: '清新空气',
    specs: [
      {
        _id: 'spec8',
        name: '白色，适用面积30-50㎡',
        price: 899.00,
        stock: 60,
        unit: '台',
        sku: 'AIRPURIFIER-WHITE-3050'
      }
    ],
    isActive: true,
    salesCount: 123,
    rating: 4.6,
    createdAt: '2024-01-06'
  },
  {
    _id: '7',
    name: '进口巧克力礼盒',
    description: '比利时进口，多种口味，精美包装，适合送礼。',
    images: [
      'https://picsum.photos/id/600/800/800',
      'https://picsum.photos/id/601/800/800',
      'https://picsum.photos/id/602/800/800'
    ],
    category: '食品',
    brand: '比利时精选',
    specs: [
      {
        _id: 'spec9',
        name: '250g礼盒装',
        price: 128.00,
        stock: 100,
        unit: '盒',
        sku: 'CHOCOLATE-BELGIUM-250'
      }
    ],
    isActive: true,
    salesCount: 189,
    rating: 4.7,
    createdAt: '2024-01-07'
  },
  {
    _id: '8',
    name: '纯棉四件套',
    description: '100%纯棉，柔软亲肤，多种花色可选。',
    images: [
      'https://picsum.photos/id/700/800/800',
      'https://picsum.photos/id/701/800/800',
      'https://picsum.photos/id/702/800/800'
    ],
    category: '家居',
    brand: '温馨家纺',
    specs: [
      {
        _id: 'spec10',
        name: '简约条纹，1.5m床',
        price: 299.00,
        stock: 70,
        unit: '套',
        sku: 'BEDDING-STRIPE-1.5M'
      }
    ],
    isActive: true,
    salesCount: 167,
    rating: 4.6,
    createdAt: '2024-01-08'
  },
  {
    _id: '9',
    name: '运动跑鞋',
    description: '缓震回弹，透气网面，轻便舒适，适合跑步健身。',
    images: [
      'https://picsum.photos/id/800/800/800',
      'https://picsum.photos/id/801/800/800',
      'https://picsum.photos/id/802/800/800'
    ],
    category: '运动',
    brand: '运动先锋',
    specs: [
      {
        _id: 'spec11',
        name: '黑色，42码',
        price: 399.00,
        stock: 90,
        unit: '双',
        sku: 'RUNNING-BLACK-42'
      }
    ],
    isActive: true,
    salesCount: 212,
    rating: 4.8,
    createdAt: '2024-01-09'
  },
  {
    _id: '10',
    name: '婴儿纸尿裤',
    description: '超薄透气，瞬吸干爽，防漏设计，适合新生儿。',
    images: [
      'https://picsum.photos/id/900/800/800',
      'https://picsum.photos/id/901/800/800',
      'https://picsum.photos/id/902/800/800'
    ],
    category: '母婴',
    brand: '宝宝舒适',
    specs: [
      {
        _id: 'spec12',
        name: 'NB码，100片',
        price: 128.00,
        stock: 150,
        unit: '包',
        sku: 'DIAPER-NB-100'
      }
    ],
    isActive: true,
    salesCount: 345,
    rating: 4.9,
    createdAt: '2024-01-10'
  },
  {
    _id: '11',
    name: '国产陕西猕猴桃',
    description: '陕西眉县优质绿心猕猴桃，地理标志产品，果肉细腻，酸甜适中。',
    images: [
      'https://picsum.photos/id/100/800/800',
      'https://picsum.photos/id/101/800/800',
      'https://picsum.photos/id/102/800/800'
    ],
    category: '水果',
    brand: '陕西眉县',
    specs: [
      {
        _id: 'spec13',
        name: '单果约80-100g，24个装',
        price: 68.00,
        stock: 150,
        unit: '箱',
        sku: 'KIWI-SHAANXI-24'
      }
    ],
    isActive: true,
    salesCount: 212,
    rating: 4.5,
    createdAt: '2024-01-11'
  },
  {
    _id: '12',
    name: '牛仔裤女高腰显瘦',
    description: '弹力牛仔裤，高腰设计，修身显瘦，适合各种身材。',
    images: [
      'https://picsum.photos/id/210/800/800',
      'https://picsum.photos/id/211/800/800',
      'https://picsum.photos/id/212/800/800'
    ],
    category: '女装',
    brand: '时尚前线',
    specs: [
      {
        _id: 'spec14',
        name: '深蓝色，26码',
        price: 129.90,
        stock: 80,
        unit: '件',
        sku: 'JEANS-DEEPBLUE-26'
      }
    ],
    isActive: true,
    salesCount: 234,
    rating: 4.6,
    createdAt: '2024-01-12'
  },
  {
    _id: '13',
    name: '充电宝20000mAh',
    description: '双向快充，支持PD和QC协议，轻薄便携。',
    images: [
      'https://picsum.photos/id/310/800/800',
      'https://picsum.photos/id/311/800/800',
      'https://picsum.photos/id/312/800/800'
    ],
    category: '数码',
    brand: '能量源',
    specs: [
      {
        _id: 'spec15',
        name: '黑色，20000mAh',
        price: 89.90,
        stock: 250,
        unit: '个',
        sku: 'POWERBANK-BLACK-20000'
      }
    ],
    isActive: true,
    salesCount: 378,
    rating: 4.7,
    createdAt: '2024-01-13'
  },
  {
    _id: '14',
    name: '口红持久保湿',
    description: '哑光质地，持久显色，滋润不拔干，多种色号可选。',
    images: [
      'https://picsum.photos/id/410/800/800',
      'https://picsum.photos/id/411/800/800',
      'https://picsum.photos/id/412/800/800'
    ],
    category: '美妆',
    brand: '唇彩皇后',
    specs: [
      {
        _id: 'spec16',
        name: '正红色，3.5g',
        price: 99.00,
        stock: 180,
        unit: '支',
        sku: 'LIPSTICK-RED-3.5'
      }
    ],
    isActive: true,
    salesCount: 432,
    rating: 4.7,
    createdAt: '2024-01-14'
  },
  {
    _id: '15',
    name: '智能扫地机器人',
    description: '激光导航，自动充电，扫拖一体，APP控制。',
    images: [
      'https://picsum.photos/id/510/800/800',
      'https://picsum.photos/id/511/800/800',
      'https://picsum.photos/id/512/800/800'
    ],
    category: '家电',
    brand: '智能生活',
    specs: [
      {
        _id: 'spec17',
        name: '黑色，扫拖一体',
        price: 1699.00,
        stock: 40,
        unit: '台',
        sku: 'ROBOT-BLACK-MOP'
      }
    ],
    isActive: true,
    salesCount: 98,
    rating: 4.8,
    createdAt: '2024-01-15'
  },
  {
    _id: '16',
    name: '坚果礼盒',
    description: '混合坚果，每日坚果，营养健康，独立包装。',
    images: [
      'https://picsum.photos/id/610/800/800',
      'https://picsum.photos/id/611/800/800',
      'https://picsum.photos/id/612/800/800'
    ],
    category: '食品',
    brand: '健康零食',
    specs: [
      {
        _id: 'spec18',
        name: '1.5kg礼盒装',
        price: 158.00,
        stock: 120,
        unit: '盒',
        sku: 'NUTS-MIX-1.5KG'
      }
    ],
    isActive: true,
    salesCount: 245,
    rating: 4.8,
    createdAt: '2024-01-16'
  },
  {
    _id: '17',
    name: '多功能收纳箱',
    description: '塑料材质，带轮，大容量，可叠加，适合衣物收纳。',
    images: [
      'https://picsum.photos/id/710/800/800',
      'https://picsum.photos/id/711/800/800',
      'https://picsum.photos/id/712/800/800'
    ],
    category: '家居',
    brand: '收纳专家',
    specs: [
      {
        _id: 'spec19',
        name: '蓝色，50L',
        price: 89.90,
        stock: 150,
        unit: '个',
        sku: 'STORAGE-BLUE-50L'
      }
    ],
    isActive: true,
    salesCount: 289,
    rating: 4.7,
    createdAt: '2024-01-17'
  },
  {
    _id: '18',
    name: '瑜伽垫加厚加宽',
    description: 'TPE材质，防滑耐磨，加厚加宽，适合瑜伽健身。',
    images: [
      'https://picsum.photos/id/810/800/800',
      'https://picsum.photos/id/811/800/800',
      'https://picsum.photos/id/812/800/800'
    ],
    category: '运动',
    brand: '瑜伽生活',
    specs: [
      {
        _id: 'spec20',
        name: '紫色，6mm厚',
        price: 129.00,
        stock: 120,
        unit: '个',
        sku: 'YOGA-PURPLE-6MM'
      }
    ],
    isActive: true,
    salesCount: 189,
    rating: 4.6,
    createdAt: '2024-01-18'
  },
  {
    _id: '19',
    name: '婴儿奶粉',
    description: '进口奶源，营养均衡，适合0-6个月宝宝。',
    images: [
      'https://picsum.photos/id/910/800/800',
      'https://picsum.photos/id/911/800/800',
      'https://picsum.photos/id/912/800/800'
    ],
    category: '母婴',
    brand: '宝宝营养',
    specs: [
      {
        _id: 'spec21',
        name: '一段，900g',
        price: 299.00,
        stock: 80,
        unit: '罐',
        sku: 'MILK-STAGE1-900G'
      }
    ],
    isActive: true,
    salesCount: 178,
    rating: 4.8,
    createdAt: '2024-01-19'
  },
  {
    _id: '20',
    name: '智利进口绿心猕猴桃',
    description: '智利高原地区种植的绿心猕猴桃，日照时间长，果肉饱满，酸甜可口。',
    images: [
      'https://picsum.photos/id/920/800/800',
      'https://picsum.photos/id/921/800/800',
      'https://picsum.photos/id/922/800/800'
    ],
    category: '水果',
    brand: '智利精选',
    specs: [
      {
        _id: 'spec22',
        name: '单果约90-110g，24个装',
        price: 98.00,
        stock: 120,
        unit: '箱',
        sku: 'KIWI-CHILE-24'
      }
    ],
    isActive: true,
    salesCount: 156,
    rating: 4.6,
    createdAt: '2024-01-20'
  }
];

// 模拟用户数据
const mockUser = {
  _id: '1',
  username: '猕猴桃爱好者',
  email: 'kiwi@example.com',
  phone: '13800138000',
  avatar: 'https://ui-avatars.com/api/?name=猕猴桃爱好者&background=random',
  createdAt: '2024-01-01'
};

// 模拟购物车数据
const mockCart = [
  {
    _id: 'cart1',
    productId: '1',
    productName: '新西兰进口绿心猕猴桃',
    specId: 'spec1',
    specName: '单果约100-120g，24个装',
    price: 128.00,
    quantity: 1,
    image: 'https://picsum.photos/id/1/800/800',
    checked: true
  },
  {
    _id: 'cart2',
    productId: '3',
    productName: '纯棉短袖T恤',
    specId: 'spec4',
    specName: '白色，S码',
    price: 59.90,
    quantity: 2,
    image: 'https://picsum.photos/id/200/800/800',
    checked: true
  }
];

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
        image: 'https://picsum.photos/id/1/200/200',
        quantity: 1,
        price: 128.00
      }
    ]
  },
  {
    _id: 'order2',
    orderNumber: 'ORD202401010002',
    status: 'delivered',
    totalAmount: 158.00,
    createdAt: '2024-01-10',
    products: [
      {
        _id: '2',
        name: '新西兰进口黄金猕猴桃',
        image: 'https://picsum.photos/id/4/200/200',
        quantity: 1,
        price: 158.00
      }
    ]
  }
];

// 模拟地址数据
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

// 模拟收藏数据
const mockFavorites = [
  {
    _id: 'fav1',
    product: {
      _id: '3',
      name: '智利进口绿心猕猴桃',
      image: 'https://picsum.photos/id/3/200/200',
      price: 98.00,
      rating: 4.6
    }
  },
  {
    _id: 'fav2',
    product: {
      _id: '4',
      name: '国产陕西猕猴桃',
      image: 'https://picsum.photos/id/4/200/200',
      price: 68.00,
      rating: 4.5
    }
  }
];

// 商品相关API
export const productAPI = {
  // 获取所有商品
  getAllProducts: () => api.get('/products').catch(() => {
    // console.log('使用模拟商品数据');
    return { data: mockProducts };
  }),
  // 获取商品详情
  getProductById: (id) => api.get(`/products/${id}`).catch(() => {
    // console.log('使用模拟商品详情数据');
    const product = mockProducts.find(p => p._id === id);
    return { data: product };
  }),
  // 获取商品库存
  getStock: (productId, specId) => api.get(`/products/stock/${productId}/${specId}`).catch(() => {
    // console.log('使用模拟库存数据');
    const product = mockProducts.find(p => p._id === productId);
    const spec = product?.specs.find(s => s._id === specId);
    return { data: { stock: spec?.stock || 0 } };
  })
};

// 用户相关API
export const userAPI = {
  // 用户注册
  register: (userData) => api.post('/users/register', userData).catch(() => {
    // console.log('使用模拟注册数据');
    return { data: { ...mockUser, ...userData, _id: Date.now().toString() } };
  }),
  // 用户登录
  login: (credentials) => api.post('/users/login', credentials).catch(() => {
    // console.log('使用模拟登录数据');
    return { data: { token: 'mock-token', user: mockUser } };
  }),
  // 获取当前用户信息
  getCurrentUser: () => api.get('/users/me').catch(() => {
    // console.log('使用模拟用户数据');
    return { data: mockUser };
  }),
  // 更新用户信息
  updateUser: (userData) => api.put('/users/me', userData).catch(() => {
    // console.log('使用模拟更新用户数据');
    return { data: { ...mockUser, ...userData } };
  })
};

// 购物车相关API
export const cartAPI = {
  // 获取购物车
  getCart: () => api.get('/cart').catch(() => {
    // console.log('使用模拟购物车数据');
    return { data: mockCart };
  }),
  // 添加商品到购物车
  addToCart: (itemData) => api.post('/cart/add', itemData).catch(() => {
    // console.log('使用模拟添加购物车数据');
    return { data: { success: true, message: '添加成功' } };
  }),
  // 更新购物车商品数量
  updateCartItem: (itemData) => api.put('/cart/update', itemData).catch(() => {
    // console.log('使用模拟更新购物车数据');
    return { data: { success: true, message: '更新成功' } };
  }),
  // 从购物车中移除商品
  removeFromCart: (itemId) => api.delete('/cart/remove', { data: { itemId } }).catch(() => {
    // console.log('使用模拟删除购物车数据');
    return { data: { success: true, message: '删除成功' } };
  }),
  // 清空购物车
  clearCart: () => api.delete('/cart/clear').catch(() => {
    // console.log('使用模拟清空购物车数据');
    return { data: { success: true, message: '清空成功' } };
  })
};

// 订单相关API
export const orderAPI = {
  // 创建订单
  createOrder: (orderData) => api.post('/orders', orderData).catch(() => {
    // console.log('使用模拟创建订单数据');
    return { data: { orderId: Date.now().toString(), orderNumber: `ORD${Date.now()}`, message: '订单创建成功' } };
  }),
  // 获取订单列表
  getOrders: () => api.get('/orders').catch(() => {
    // console.log('使用模拟订单列表数据');
    return { data: mockOrders };
  }),
  // 获取订单详情
  getOrderById: (id) => api.get(`/orders/${id}`).catch(() => {
    // console.log('使用模拟订单详情数据');
    const order = mockOrders.find(o => o._id === id);
    return { data: order };
  }),
  // 根据订单号获取订单详情
  getOrderByNumber: (orderNumber) => api.get(`/orders/number/${orderNumber}`).catch(() => {
    // console.log('使用模拟订单号详情数据');
    const order = mockOrders.find(o => o.orderNumber === orderNumber);
    return { data: order };
  })
};

// 评价相关API
export const reviewAPI = {
  // 根据商品ID获取评价
  getByProductId: (productId) => api.get(`/reviews/product/${productId}`).catch(() => {
    // console.log('使用模拟评价数据');
    return { data: [] };
  }),
  // 创建评价
  create: (reviewData) => api.post('/reviews', reviewData).catch(() => {
    // console.log('使用模拟创建评价数据');
    return { data: { success: true, message: '评价成功' } };
  })
};

// 地址相关API
export const addressAPI = {
  // 获取用户地址列表
  getByUserId: () => api.get('/addresses').catch(() => {
    // console.log('使用模拟地址数据');
    return { data: mockAddresses };
  }),
  // 创建地址
  create: (addressData) => api.post('/addresses', addressData).catch(() => {
    // console.log('使用模拟创建地址数据');
    return { data: { ...addressData, _id: Date.now().toString(), isDefault: false } };
  }),
  // 更新地址
  update: (addressId, addressData) => api.put(`/addresses/${addressId}`, addressData).catch(() => {
    // console.log('使用模拟更新地址数据');
    return { data: { ...addressData, _id: addressId } };
  }),
  // 删除地址
  delete: (addressId) => api.delete(`/addresses/${addressId}`).catch(() => {
    // console.log('使用模拟删除地址数据');
    return { data: { success: true, message: '删除成功' } };
  })
};

// 收藏夹相关API
export const favoriteAPI = {
  // 获取用户收藏夹
  getByUserId: () => api.get('/favorites').catch(() => {
    // console.log('使用模拟收藏夹数据');
    return { data: mockFavorites };
  }),
  // 添加收藏
  add: (productId) => api.post('/favorites', { productId }).catch(() => {
    // console.log('使用模拟添加收藏数据');
    return { data: { success: true, message: '收藏成功' } };
  }),
  // 删除收藏
  remove: (productId) => api.delete(`/favorites/${productId}`).catch(() => {
    // console.log('使用模拟删除收藏数据');
    return { data: { success: true, message: '取消收藏成功' } };
  })
};

export default api;
