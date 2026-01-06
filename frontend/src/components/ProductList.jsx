import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import InfluencerSection from './InfluencerSection';
import SeasonalProducts from './SeasonalProducts';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    searchQuery: '',
    priceRange: [0, 300],
    sortBy: 'default',
    selectedType: 'all'
  });
  const [sortOption, setSortOption] = useState('default');
  const [selectedType, setSelectedType] = useState('all');
  
  // 处理品种筛选
  const handleTypeFilter = (type) => {
    setSelectedType(type);
    let result = [...products];
    
    // 应用品种筛选
    if (type !== 'all') {
      result = result.filter(product => product.name.includes(type));
    }
    
    // 应用排序
    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.specs[0].price - b.specs[0].price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.specs[0].price - a.specs[0].price);
        break;
      case 'sales-desc':
        result.sort((a, b) => b.salesCount - a.salesCount);
        break;
      default:
        result.sort((a, b) => b.salesCount - a.salesCount);
        break;
    }
    
    setFilteredProducts(result);
  };

  // 初始加载商品数据
  const fetchProducts = async () => {
    try {
      setLoading(true);
      // 使用猕猴桃相关的mock数据
      const mockProducts = [
        {
          _id: '1',
          brand: '陕西眉县',
          name: '陕西徐香绿心猕猴桃',
          description: '陕西眉县优质绿心猕猴桃，果肉翠绿，酸甜多汁，富含维生素C。',
          images: ['https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=220&h=220&fit=crop&bg=ffffff'],
          price: 29.90,
          specs: [
            {
              _id: 'spec1',
              name: '5斤装（单果80-100g）',
              price: 29.90,
              originalPrice: 39.90,
              stock: 100
            }
          ],
          salesCount: 2000
        },
        {
          _id: '2',
          brand: '四川蒲江',
          name: '四川黄心猕猴桃',
          description: '四川蒲江黄心猕猴桃，果肉金黄，甜度高，口感细腻。',
          images: ['https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=220&h=220&fit=crop&bg=ffffff'],
          price: 35.90,
          specs: [
            {
              _id: 'spec2',
              name: '5斤装（单果80-100g）',
              price: 35.90,
              originalPrice: 45.90,
              stock: 100
            }
          ],
          salesCount: 1500
        },
        {
          _id: '3',
          brand: '贵州修文',
          name: '贵州红心猕猴桃',
          description: '贵州修文红心猕猴桃，果肉鲜红，甜度高，营养丰富。',
          images: ['https://images.unsplash.com/photo-1575543115067-3594920dc077?w=220&h=220&fit=crop&bg=ffffff'],
          price: 45.90,
          specs: [
            {
              _id: 'spec3',
              name: '5斤装（单果70-90g）',
              price: 45.90,
              originalPrice: 55.90,
              stock: 100
            }
          ],
          salesCount: 1000
        },
        {
          _id: '4',
          brand: '陕西眉县',
          name: '有机绿心猕猴桃',
          description: '有机种植，无农药残留，果肉翠绿，酸甜可口。',
          images: ['https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=220&h=220&fit=crop&bg=ffffff'],
          price: 59.90,
          specs: [
            {
              _id: 'spec4',
              name: '5斤装（单果90-110g）',
              price: 59.90,
              originalPrice: 69.90,
              stock: 100
            }
          ],
          salesCount: 800
        },
        {
          _id: '5',
          brand: '新西兰',
          name: '新西兰进口绿心猕猴桃',
          description: '新西兰进口佳沛绿心猕猴桃，果肉翠绿，口感绝佳。',
          images: ['https://images.unsplash.com/photo-1575543115067-3594920dc077?w=220&h=220&fit=crop&bg=ffffff'],
          price: 79.90,
          specs: [
            {
              _id: 'spec5',
              name: '24个装（单果100-120g）',
              price: 79.90,
              originalPrice: 99.90,
              stock: 100
            }
          ],
          salesCount: 500
        },
        {
          _id: '6',
          brand: '四川蒲江',
          name: '四川红阳红心猕猴桃',
          description: '四川蒲江红阳红心猕猴桃，果肉鲜红，甜度高，果香浓郁。',
          images: ['https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=220&h=220&fit=crop&bg=ffffff'],
          price: 49.90,
          specs: [
            {
              _id: 'spec6',
              name: '5斤装（单果70-90g）',
              price: 49.90,
              originalPrice: 59.90,
              stock: 100
            }
          ],
          salesCount: 1200
        }
      ];
      
      setProducts(mockProducts);
      setFilteredProducts(mockProducts);
      setError(null);
    } catch (err) {
      setError('获取商品列表失败');
      // console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 初始加载
  useEffect(() => {
    fetchProducts();
  }, []);

  // 处理筛选条件变化
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    
    // 应用筛选条件
    let result = [...products];
    
    // 搜索筛选
    if (newFilters.searchQuery) {
      const query = newFilters.searchQuery.toLowerCase();
      result = result.filter(product => 
        product.name.toLowerCase().includes(query) || 
        product.description.toLowerCase().includes(query)
      );
    }
    
    // 价格范围筛选
    result = result.filter(product => {
      const price = product.specs[0].price;
      return price >= newFilters.priceRange[0] && price <= newFilters.priceRange[1];
    });
    
    // 排序
    switch (newFilters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.specs[0].price - b.specs[0].price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.specs[0].price - a.specs[0].price);
        break;
      case 'sales-desc':
        result.sort((a, b) => b.salesCount - a.salesCount);
        break;
      default:
        // 默认排序（按销量）
        result.sort((a, b) => b.salesCount - a.salesCount);
        break;
    }
    
    setFilteredProducts(result);
  };

  // 处理排序变化
  const handleSortChange = (e) => {
    const sortBy = e.target.value;
    setSortOption(sortBy);
    handleFilterChange({ ...filters, sortBy });
  };

  if (loading) {
    return (
      <div className="py-8">
        {/* Banner区骨架 */}
        <div className="banner mb-16">
          <div className="h-[500px] bg-border-color/20 animate-pulse"></div>
        </div>
        
        {/* 分类区骨架 */}
        <div className="container mx-auto mb-16">
          <div className="h-8 bg-border-color/20 rounded-full w-1/3 mx-auto mb-8 animate-pulse"></div>
          <div className="flex flex-wrap justify-center gap-8">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="category-card w-64 h-80 cursor-pointer">
                <div className="w-full h-60 overflow-hidden bg-border-color/20 rounded-12 animate-pulse"></div>
                <div className="p-4 text-center">
                  <div className="h-6 bg-border-color/20 rounded-full w-1/2 mx-auto animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
          <div className="h-1 bg-border-color/20 mt-12 animate-pulse"></div>
        </div>
        
        {/* 达人种草和当季新品骨架 */}
        <div className="container mx-auto mb-12">
          <div className="h-12 bg-border-color/20 rounded-12 mb-8 animate-pulse"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="bg-border-color/20 rounded-12 h-40 animate-pulse"></div>
            ))}
          </div>
        </div>
        
        {/* 筛选和排序栏骨架 */}
        <div className="container mx-auto mb-12">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex flex-wrap gap-4">
              {[...Array(5)].map((_, index) => (
                <div key={index} className="h-10 bg-border-color/20 rounded-full px-6 animate-pulse"></div>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="h-6 bg-border-color/20 rounded-full w-20 animate-pulse"></div>
              <div className="h-10 bg-border-color/20 rounded-lg px-4 animate-pulse"></div>
            </div>
          </div>
        </div>
        
        {/* 商品列表骨架 */}
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="bg-background-color rounded-12 shadow-sm overflow-hidden border border-border-color animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                {/* 商品图片骨架 */}
                <div className="product-image relative w-full aspect-square bg-border-color/20 rounded-t-12 flex items-center justify-center">
                  {/* 猕猴桃轮廓骨架 */}
                  <svg className="w-32 h-32 text-border-color/50 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-3-12l6 6m0-6l-6 6" />
                  </svg>
                </div>
                
                {/* 商品信息骨架 */}
                <div className="p-5">
                  {/* 产地标签骨架 */}
                  <div className="h-4 bg-border-color/20 rounded-full w-20 mb-2 animate-pulse"></div>
                  
                  {/* 商品名称骨架 */}
                  <div className="h-6 bg-border-color/20 rounded-full w-3/4 mb-3 animate-pulse"></div>
                  
                  {/* 评分和销量骨架 */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-5 bg-border-color/20 rounded-full w-20 animate-pulse"></div>
                    <div className="h-4 bg-border-color/20 rounded-full w-16 animate-pulse"></div>
                  </div>
                  
                  {/* 价格骨架 */}
                  <div className="flex items-baseline gap-3 mb-4">
                    <div className="h-8 bg-border-color/20 rounded-full w-24 animate-pulse"></div>
                    <div className="h-4 bg-border-color/20 rounded-full w-16 animate-pulse"></div>
                  </div>
                  
                  {/* 规格选择骨架 */}
                  <div className="flex gap-3 mb-4">
                    {[...Array(2)].map((_, i) => (
                      <div key={i} className="h-8 bg-border-color/20 rounded-full flex-1 animate-pulse"></div>
                    ))}
                  </div>
                  
                  {/* 购买按钮骨架 */}
                  <div className="h-12 bg-border-color/20 rounded-full animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="container mx-auto py-8 text-black text-center">{error}</div>;
  }

  return (
    <div className="py-8">
      {/* Banner区 - 全屏沉浸式 */}
      <div className="banner mb-16">
        {/* 动态视频背景 */}
        <video 
          className="banner-video" 
          autoPlay 
          muted 
          loop 
          playsInline
          preload="auto"
        >
          <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
          {/* 视频加载失败时显示的静态图片 */}
          <img 
            src="https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=1920&h=1080&fit=crop" 
            alt="猕猴桃果园" 
            className="banner-image"
          />
        </video>
        
        {/* 深绿到浅绿的渐变蒙版 */}
        <div className="banner-overlay"></div>
        
        {/* 内容叠加层 */}
        <div className="banner-content">
          {/* 信任/稀缺性标签 */}
          <div className="banner-tags">
            <div className="tag-pill tag-limited">当季限定</div>
            <div className="tag-pill tag-direct">产地直采</div>
          </div>
          
          <h1 className="banner-title">
            当季·自然之味
          </h1>
          <p className="banner-subtitle">
            每一口都是产地直供的新鲜
          </p>
          <button className="banner-btn btn-primary mt-6 px-8 py-3">
            探索当季
          </button>
          
          {/* 视觉引导元素 - 向下箭头 */}
          <div className="scroll-indicator">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
      
      {/* 水果分类区 */}
      <div className="container mx-auto mb-16">
        <h2 className="text-2xl font-bold text-center mb-10">精选水果品类</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {[
            { 
              name: '猕猴桃', 
              image: '/images/product/DSC_6988.JPG',
              type: '猕猴桃'
            },
            { 
              name: '车厘子', 
              image: '/images/product/DSC_6988.JPG',
              type: '车厘子'
            },
            { 
              name: '蓝莓', 
              image: '/images/product/DSC_6988.JPG',
              type: '蓝莓'
            }
          ].map((category, index) => (
            <div 
              key={index}
              className="category-card w-64 h-80 cursor-pointer"
              onClick={() => handleTypeFilter(category.name)}
            >
              <div className="w-full h-60 overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover transition-transform duration-700 category-card:hover:scale-110"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=400&h=300&fit=crop&bg=ffffff';
                  }}
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-text-primary">{category.name}</h3>
              </div>
            </div>
          ))}
        </div>
        {/* 细线条分隔 */}
        <div className="divider mt-12"></div>
      </div>
      
      {/* 达人种草专区 */}
      <div className="container mx-auto">
        <InfluencerSection />
      </div>
      
      {/* 当季新品专区 */}
      <div className="container mx-auto">
        <SeasonalProducts />
      </div>
      
      {/* 筛选和排序栏 */}
      <div className="container mx-auto mb-12">
        <div className="flex flex-wrap items-center justify-center gap-6">
          {/* 品种标签筛选 */}
          <div className="flex flex-wrap gap-4">
            {/* 全部分类 */}
            <button 
              key="all"
              className={`py-2 px-6 rounded-full text-sm font-medium transition-colors ${selectedType === 'all' ? 'bg-primary-color text-white' : 'bg-border-color/20 text-text-primary hover:bg-border-color/40'}`}
              onClick={() => handleTypeFilter('all')}
            >
              全部
            </button>
            {[
              { name: '绿心猕猴桃' },
              { name: '黄心猕猴桃' },
              { name: '红心猕猴桃' },
              { name: '有机猕猴桃' }
            ].map((type, index) => (
              <button 
                key={index}
                className={`py-2 px-6 rounded-full text-sm font-medium transition-colors ${selectedType === type.name ? 'bg-primary-color text-white' : 'bg-border-color/20 text-text-primary hover:bg-border-color/40'}`}
                onClick={() => handleTypeFilter(type.name)}
              >
                {type.name}
              </button>
            ))}
          </div>
          
          {/* 排序区 */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-text-secondary">排序：</span>
            <select
              value={sortOption}
              onChange={handleSortChange}
              className="py-2 px-3 border border-border-color rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-secondary-color-green focus:border-secondary-color-green"
            >
              <option value="default">综合</option>
              <option value="sales-desc">销量</option>
              <option value="price-asc">价格从低到高</option>
              <option value="price-desc">价格从高到低</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* 商品列表 */}
      <div className="flex flex-wrap justify-center gap-8 mb-16">
        {filteredProducts.map((product, index) => (
          <div 
            key={product._id} 
            className="product-card animate-fadeIn"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* 商品图片 */}
            <div className="product-image relative w-full aspect-square bg-primary-color overflow-hidden">
              <Link to={`/product/${product._id}`}>
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.target.src = '/images/product/DSC_6988.JPG';
                  }}
                  onLoad={(e) => {
                    e.target.style.opacity = '1';
                  }}
                  style={{ opacity: 0, transition: 'opacity 0.5s ease' }}
                />
              </Link>
            </div>
            
            {/* 商品信息 */}
            <div className="p-5">
              {/* 产地标签 */}
              <div className="origin-tag mb-2">
                产地：{product.brand}
              </div>
              
              {/* 商品名称 */}
              <Link to={`/product/${product._id}`} className="block mb-3">
                <h2 className="text-lg font-semibold text-text-primary line-clamp-2">
                  {product.name}
                </h2>
              </Link>
              
              {/* 规格信息 */}
              <div className="text-sm text-text-secondary mb-4">
                {product.specs[0].name}
              </div>
              
              {/* 价格 */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="price">¥{product.specs[0].price}</span>
                  {product.specs[0].originalPrice && (
                    <span className="original-price">
                      ¥{product.specs[0].originalPrice}
                    </span>
                  )}
                </div>
              </div>
              
              {/* 底部按钮区域 */}
              <div className="flex gap-3">
                <Link 
                  to={`/product/${product._id}`}
                  className="flex-1 py-2.5 text-sm border border-border-color rounded-lg text-text-primary hover:bg-primary-color transition-colors flex items-center justify-center"
                >
                  查看详情
                </Link>
                <button className="flex-1 py-2.5 text-sm btn-add-to-cart flex items-center justify-center">
                  加入购物车
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* 空状态 */}
      {filteredProducts.length === 0 && (
        <div className="bg-surface-color rounded-xl shadow-sm p-12 text-center mt-8 border border-border-color">
          <div className="text-6xl mb-4">🥝</div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">没有找到相关商品</h3>
          <p className="text-text-secondary mb-6">尝试调整筛选条件或搜索其他品种</p>
          <button 
            onClick={() => {
              setSelectedType('all');
              setSortOption('default');
              handleFilterChange({ ...filters, sortBy: 'default' });
            }}
            className="px-6 py-2 bg-primary-color text-white rounded-lg hover:bg-primary-hover transition-colors"
          >
            重置筛选
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;