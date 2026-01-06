import React from 'react';
import { Link } from 'react-router-dom';

const SeasonalProducts = () => {
  // 模拟当季新品数据
  const seasonalProducts = [
    {
      _id: '7',
      name: '中秋限定猕猴桃礼盒',
      description: '精选当季成熟的新西兰猕猴桃，搭配精美中秋礼盒包装，送礼自用两相宜。',
      image: 'https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=400&h=300&fit=crop',
      price: 198.00,
      originalPrice: 258.00,
      rating: 4.9,
      salesCount: 567,
      isLimited: true,
      stock: 100
    },
    {
      _id: '8',
      name: '圣诞车厘子礼盒',
      description: '进口智利车厘子，果径30-32mm，饱满多汁，圣诞主题包装，节日送礼首选。',
      image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=400&h=300&fit=crop',
      price: 398.00,
      originalPrice: 498.00,
      rating: 4.8,
      salesCount: 345,
      isLimited: true,
      stock: 80
    },
    {
      _id: '9',
      name: '新年尊享水果组合',
      description: '精选多种高端水果组合，包括猕猴桃、车厘子、蓝莓等，新年送礼的尊贵选择。',
      image: 'https://images.unsplash.com/photo-1587047668476-85eb43967a17?w=400&h=300&fit=crop',
      price: 598.00,
      originalPrice: 798.00,
      rating: 4.9,
      salesCount: 234,
      isLimited: true,
      stock: 50
    }
  ];

  return (
    <div className="mt-16 mb-12 bg-background-color rounded-12 shadow-sm overflow-hidden">
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-text-primary">
              当季限定
            </h2>
            <p className="text-text-secondary mt-1">
              限时发售，尝鲜从速
            </p>
          </div>
          <button className="text-secondary-color-green hover:underline font-medium">
            查看全部
          </button>
        </div>

        {/* 当季新品卡片列表 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {seasonalProducts.map((product) => (
            <div 
              key={product._id} 
              className="bg-white rounded-12 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-sm hover:-translate-y-1"
            >
              {/* 商品图片 */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                
                {/* 限量标签 */}
                {product.isLimited && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    限量发售
                  </div>
                )}
                
                {/* 库存紧张标签 */}
                {product.stock < 50 && (
                  <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    库存紧张
                  </div>
                )}
              </div>
              
              {/* 商品信息 */}
              <div className="p-5 space-y-3">
                {/* 商品名称 */}
                <h3 className="text-lg font-semibold text-text-primary line-clamp-2">
                  {product.name}
                </h3>
                
                {/* 商品描述 */}
                <p className="text-text-secondary text-sm line-clamp-2">
                  {product.description}
                </p>
                
                {/* 评分和销量 */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-secondary-color-green">
                    <span>{product.rating}</span>
                    <span>★</span>
                  </div>
                  <div className="text-text-secondary">
                    {product.salesCount}人已购
                  </div>
                </div>
                
                {/* 价格信息 */}
                <div className="flex items-end gap-3">
                  <div className="text-xl font-bold text-text-primary">
                    ¥{product.price.toFixed(2)}
                  </div>
                  <div className="text-sm text-text-secondary line-through">
                    ¥{product.originalPrice.toFixed(2)}
                  </div>
                </div>
                
                {/* 立即购买按钮 */}
                <div className="pt-3">
                  <Link 
                    to={`/product/${product._id}`}
                    className="w-full bg-secondary-color-green text-white py-2.5 rounded-full text-sm font-semibold hover:bg-secondary-color-green/90 transition-all duration-300 transform hover:translate-y-[-1px] flex items-center justify-center"
                  >
                    立即尝鲜
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SeasonalProducts;