const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

// 连接数据库
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/kiwishop')
  .then(() => console.log('MongoDB连接成功'))
  .catch(err => console.error('MongoDB连接失败:', err));

// 多品类商品数据
const products = [
  {
    name: '新西兰进口绿心猕猴桃',
    description: '来自新西兰的优质绿心猕猴桃，果肉翠绿，酸甜多汁，富含维生素C。',
    images: [
      'https://example.com/kiwi-green-1.jpg',
      'https://example.com/kiwi-green-2.jpg',
      'https://example.com/kiwi-green-3.jpg'
    ],
    category: '水果',
    brand: '新西兰佳沛',
    specs: [
      {
        name: '单果约100-120g，24个装',
        price: 128.00,
        stock: 100,
        unit: '箱',
        sku: 'KIWI-GREEN-24'
      },
      {
        name: '单果约100-120g，36个装',
        price: 188.00,
        stock: 80,
        unit: '箱',
        sku: 'KIWI-GREEN-36'
      },
      {
        name: '单果约120-150g，20个装',
        price: 158.00,
        stock: 60,
        unit: '箱',
        sku: 'KIWI-GREEN-20-LARGE'
      }
    ],
    isActive: true,
    salesCount: 256,
    rating: 4.8
  },
  {
    name: '新西兰进口黄金猕猴桃',
    description: '新西兰阳光充足地区种植的黄金猕猴桃，果肉金黄，香甜浓郁，口感细腻。',
    images: [
      'https://example.com/kiwi-gold-1.jpg',
      'https://example.com/kiwi-gold-2.jpg',
      'https://example.com/kiwi-gold-3.jpg'
    ],
    category: '水果',
    brand: '新西兰佳沛',
    specs: [
      {
        name: '单果约90-110g，22个装',
        price: 158.00,
        stock: 90,
        unit: '箱',
        sku: 'KIWI-GOLD-22'
      },
      {
        name: '单果约90-110g，33个装',
        price: 228.00,
        stock: 70,
        unit: '箱',
        sku: 'KIWI-GOLD-33'
      },
      {
        name: '单果约110-130g，18个装',
        price: 188.00,
        stock: 50,
        unit: '箱',
        sku: 'KIWI-GOLD-18-LARGE'
      }
    ],
    isActive: true,
    salesCount: 189,
    rating: 4.9
  },
  {
    name: '智利进口绿心猕猴桃',
    description: '智利高原地区种植的绿心猕猴桃，日照时间长，果肉饱满，酸甜可口。',
    images: [
      'https://example.com/kiwi-chile-1.jpg',
      'https://example.com/kiwi-chile-2.jpg',
      'https://example.com/kiwi-chile-3.jpg'
    ],
    category: '水果',
    brand: '智利精选',
    specs: [
      {
        name: '单果约90-110g，24个装',
        price: 98.00,
        stock: 120,
        unit: '箱',
        sku: 'KIWI-CHILE-24'
      },
      {
        name: '单果约90-110g，36个装',
        price: 148.00,
        stock: 90,
        unit: '箱',
        sku: 'KIWI-CHILE-36'
      }
    ],
    isActive: true,
    salesCount: 156,
    rating: 4.6
  },
  {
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
        name: '单果约80-100g，24个装',
        price: 68.00,
        stock: 150,
        unit: '箱',
        sku: 'KIWI-SHAANXI-24'
      },
      {
        name: '单果约80-100g，36个装',
        price: 98.00,
        stock: 120,
        unit: '箱',
        sku: 'KIWI-SHAANXI-36'
      }
    ],
    isActive: true,
    salesCount: 212,
    rating: 4.5
  },
  // 服饰类商品
  {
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
        name: '白色，S码',
        price: 59.90,
        stock: 100,
        unit: '件',
        sku: 'TSHIRT-WHITE-S'
      },
      {
        name: '黑色，M码',
        price: 59.90,
        stock: 120,
        unit: '件',
        sku: 'TSHIRT-BLACK-M'
      },
      {
        name: '蓝色，L码',
        price: 59.90,
        stock: 90,
        unit: '件',
        sku: 'TSHIRT-BLUE-L'
      }
    ],
    isActive: true,
    salesCount: 345,
    rating: 4.7
  },
  {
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
        name: '深蓝色，26码',
        price: 129.90,
        stock: 80,
        unit: '件',
        sku: 'JEANS-DEEPBLUE-26'
      },
      {
        name: '浅蓝色，28码',
        price: 129.90,
        stock: 100,
        unit: '件',
        sku: 'JEANS-LIGHTBLUE-28'
      }
    ],
    isActive: true,
    salesCount: 234,
    rating: 4.6
  },
  // 数码类商品
  {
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
        name: '黑色',
        price: 199.00,
        stock: 200,
        unit: '副',
        sku: 'HEADPHONE-BLACK'
      },
      {
        name: '白色',
        price: 199.00,
        stock: 180,
        unit: '副',
        sku: 'HEADPHONE-WHITE'
      }
    ],
    isActive: true,
    salesCount: 456,
    rating: 4.8
  },
  {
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
        name: '黑色，20000mAh',
        price: 89.90,
        stock: 250,
        unit: '个',
        sku: 'POWERBANK-BLACK-20000'
      },
      {
        name: '白色，20000mAh',
        price: 89.90,
        stock: 220,
        unit: '个',
        sku: 'POWERBANK-WHITE-20000'
      }
    ],
    isActive: true,
    salesCount: 378,
    rating: 4.7
  },
  // 美妆类商品
  {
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
        name: '10片装',
        price: 79.90,
        stock: 300,
        unit: '盒',
        sku: 'MASK-HYALURONIC-10'
      },
      {
        name: '20片装',
        price: 149.90,
        stock: 250,
        unit: '盒',
        sku: 'MASK-HYALURONIC-20'
      }
    ],
    isActive: true,
    salesCount: 567,
    rating: 4.9
  },
  {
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
        name: '正红色，3.5g',
        price: 99.00,
        stock: 180,
        unit: '支',
        sku: 'LIPSTICK-RED-3.5'
      },
      {
        name: '豆沙色，3.5g',
        price: 99.00,
        stock: 200,
        unit: '支',
        sku: 'LIPSTICK-BEAN-3.5'
      },
      {
        name: '橘红色，3.5g',
        price: 99.00,
        stock: 150,
        unit: '支',
        sku: 'LIPSTICK-ORANGE-3.5'
      }
    ],
    isActive: true,
    salesCount: 432,
    rating: 4.7
  },
  // 家电类商品
  {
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
        name: '白色，适用面积30-50㎡',
        price: 899.00,
        stock: 60,
        unit: '台',
        sku: 'AIRPURIFIER-WHITE-3050'
      }
    ],
    isActive: true,
    salesCount: 123,
    rating: 4.6
  },
  {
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
        name: '黑色，扫拖一体',
        price: 1699.00,
        stock: 40,
        unit: '台',
        sku: 'ROBOT-BLACK-MOP'
      }
    ],
    isActive: true,
    salesCount: 98,
    rating: 4.8
  },
  // 食品类商品
  {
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
        name: '250g礼盒装',
        price: 128.00,
        stock: 100,
        unit: '盒',
        sku: 'CHOCOLATE-BELGIUM-250'
      },
      {
        name: '500g礼盒装',
        price: 228.00,
        stock: 80,
        unit: '盒',
        sku: 'CHOCOLATE-BELGIUM-500'
      }
    ],
    isActive: true,
    salesCount: 189,
    rating: 4.7
  },
  {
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
        name: '1.5kg礼盒装',
        price: 158.00,
        stock: 120,
        unit: '盒',
        sku: 'NUTS-MIX-1.5KG'
      }
    ],
    isActive: true,
    salesCount: 245,
    rating: 4.8
  },
  // 家居类商品
  {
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
        name: '简约条纹，1.5m床',
        price: 299.00,
        stock: 70,
        unit: '套',
        sku: 'BEDDING-STRIPE-1.5M'
      },
      {
        name: '花卉图案，1.8m床',
        price: 359.00,
        stock: 60,
        unit: '套',
        sku: 'BEDDING-FLOWER-1.8M'
      }
    ],
    isActive: true,
    salesCount: 167,
    rating: 4.6
  },
  {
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
        name: '蓝色，50L',
        price: 89.90,
        stock: 150,
        unit: '个',
        sku: 'STORAGE-BLUE-50L'
      },
      {
        name: '灰色，50L',
        price: 89.90,
        stock: 130,
        unit: '个',
        sku: 'STORAGE-GRAY-50L'
      }
    ],
    isActive: true,
    salesCount: 289,
    rating: 4.7
  },
  // 运动类商品
  {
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
        name: '黑色，42码',
        price: 399.00,
        stock: 90,
        unit: '双',
        sku: 'RUNNING-BLACK-42'
      },
      {
        name: '白色，43码',
        price: 399.00,
        stock: 80,
        unit: '双',
        sku: 'RUNNING-WHITE-43'
      }
    ],
    isActive: true,
    salesCount: 212,
    rating: 4.8
  },
  {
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
        name: '紫色，6mm厚',
        price: 129.00,
        stock: 120,
        unit: '个',
        sku: 'YOGA-PURPLE-6MM'
      },
      {
        name: '粉色，8mm厚',
        price: 159.00,
        stock: 100,
        unit: '个',
        sku: 'YOGA-PINK-8MM'
      }
    ],
    isActive: true,
    salesCount: 189,
    rating: 4.6
  },
  // 母婴类商品
  {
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
        name: 'NB码，100片',
        price: 128.00,
        stock: 150,
        unit: '包',
        sku: 'DIAPER-NB-100'
      },
      {
        name: 'S码，96片',
        price: 128.00,
        stock: 140,
        unit: '包',
        sku: 'DIAPER-S-96'
      }
    ],
    isActive: true,
    salesCount: 345,
    rating: 4.9
  },
  {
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
        name: '一段，900g',
        price: 299.00,
        stock: 80,
        unit: '罐',
        sku: 'MILK-STAGE1-900G'
      }
    ],
    isActive: true,
    salesCount: 178,
    rating: 4.8
  }
];

// 插入商品数据
const seedProducts = async () => {
  try {
    // 清空现有商品数据
    await Product.deleteMany({});
    
    // 插入新商品数据
    await Product.insertMany(products);
    
    console.log('商品数据插入成功');
    process.exit();
  } catch (err) {
    console.error('商品数据插入失败:', err);
    process.exit(1);
  }
};

seedProducts();
