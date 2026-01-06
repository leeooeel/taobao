import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';

const GoodsPage = () => {
  const location = useLocation();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // 从URL中获取搜索关键词
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const keyword = params.get('keyword');
    if (keyword) {
      setSearchKeyword(keyword);
      fetchProducts(keyword);
    } else {
      // 空关键词，获取所有猕猴桃商品
      setSearchKeyword('');
      fetchProducts('');
    }
  }, [location.search]);
  
  // 模拟商品数据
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
    }
  ];
  
  // 模拟获取商品数据
  const fetchProducts = async (keyword) => {
    setLoading(true);
    setError(null);
    try {
      // 模拟API请求延迟
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (keyword.trim()) {
        // 根据关键词筛选商品
        const filteredProducts = mockProducts.filter(product => 
          product.name.toLowerCase().includes(keyword.toLowerCase()) ||
          product.description.toLowerCase().includes(keyword.toLowerCase())
        );
        setProducts(filteredProducts);
      } else {
        // 空关键词，返回所有商品
        setProducts(mockProducts);
      }
    } catch (err) {
      setError('获取商品失败，请重试');
    } finally {
      setLoading(false);
    }
  };
  
  // 热门推荐商品
  const hotRecommendations = mockProducts.slice(0, 3);
  
  return (
    <div className="py-8">
      {/* 搜索结果标题 */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h1 className="text-2xl font-bold text-[#4a4a3a]">
          {searchKeyword ? `搜索 "${searchKeyword}" 的结果` : '猕猴桃全品类'}
        </h1>
        {!searchKeyword && (
          <p className="text-sm text-[#8a8a7a] mt-2">
            请输入猕猴桃品种 / 规格搜索
          </p>
        )}
      </div>
      
      {/* 筛选栏 */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-wrap items-center gap-4 py-3 border-b border-[#e5e5e5]">
          <span className="text-sm font-medium text-[#4a4a3a]">猕猴桃品种：</span>
          <button className="px-3 py-1 text-sm bg-[#f0f3eb] text-[#5a7247] rounded-full hover:bg-[#e5e5e5] transition-colors duration-300">
            全部
          </button>
          <button className={`px-3 py-1 text-sm rounded-full hover:bg-[#e5e5e5] transition-colors duration-300 ${searchKeyword && searchKeyword.includes('徐香') ? 'bg-[#f0f3eb] text-[#5a7247]' : 'text-[#8a8a7a]'}`}>
            徐香
          </button>
          <button className={`px-3 py-1 text-sm rounded-full hover:bg-[#e5e5e5] transition-colors duration-300 ${searchKeyword && searchKeyword.includes('翠香') ? 'bg-[#f0f3eb] text-[#5a7247]' : 'text-[#8a8a7a]'}`}>
            翠香
          </button>
          <button className={`px-3 py-1 text-sm rounded-full hover:bg-[#e5e5e5] transition-colors duration-300 ${searchKeyword && searchKeyword.includes('红阳') ? 'bg-[#f0f3eb] text-[#5a7247]' : 'text-[#8a8a7a]'}`}>
            红阳
          </button>
        </div>
      </div>
      
      {/* 商品列表 */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          /* 加载状态 */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="bg-white rounded-12 shadow-sm overflow-hidden border border-[#e5e5e5] animate-pulse">
                <div className="w-full h-48 bg-[#f0f3eb] rounded-t-12"></div>
                <div className="p-4">
                  <div className="h-6 bg-[#f0f3eb] rounded-full w-2/3 mb-3"></div>
                  <div className="h-4 bg-[#f0f3eb] rounded-full w-1/2 mb-4"></div>
                  <div className="h-8 bg-[#f0f3eb] rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          /* 错误状态 */
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🥝</div>
            <p className="text-[#8a8a7a] mb-4">{error}</p>
            <button 
              className="px-4 py-2 bg-[#5a7247] text-white rounded-8 hover:bg-[#65a30d] transition-colors duration-300"
              onClick={() => fetchProducts(searchKeyword)}
            >
              重试
            </button>
          </div>
        ) : products.length > 0 ? (
          /* 商品列表 */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product._id} className="product-card bg-white rounded-12 shadow-sm overflow-hidden border border-[#e5e5e5] transition-all duration-300 hover:shadow-md">
                {/* 商品图片 */}
                <div className="relative w-full aspect-square bg-[#f0f3eb] overflow-hidden">
                  <img 
                    src={product.images[0]} 
                    alt={product.name} 
                    className="w-full h-full object-cover p-4 transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 bg-[#5a7247] text-white text-xs px-2 py-0.5 rounded-full">
                    {product.salesCount}人已购
                  </div>
                </div>
                
                {/* 商品信息 */}
                <div className="p-4">
                  {/* 产地标签 */}
                  <div className="text-xs text-[#8a8a7a] mb-2">
                    产地：{product.brand}
                  </div>
                  
                  {/* 商品名称 */}
                  <Link to={`/product/${product._id}`} className="block mb-3">
                    <h3 className="text-lg font-semibold text-[#4a4a3a] line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>
                  
                  {/* 规格信息 */}
                  <div className="text-sm text-[#8a8a7a] mb-4">
                    {product.specs[0].name}
                  </div>
                  
                  {/* 价格 */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-[#5a7247]">¥{product.specs[0].price}</span>
                      {product.specs[0].originalPrice && (
                        <span className="text-sm text-[#8a8a7a] line-through">
                          ¥{product.specs[0].originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {/* 底部按钮 */}
                  <div className="flex gap-2">
                    <Link 
                      to={`/product/${product._id}`}
                      className="flex-1 px-3 py-2 text-sm border border-[#5a7247] text-[#5a7247] rounded-8 hover:bg-[#f0f3eb] transition-colors duration-300 text-center"
                    >
                      查看详情
                    </Link>
                    <button className="flex-1 px-3 py-2 text-sm bg-[#5a7247] text-white rounded-8 hover:bg-[#65a30d] transition-colors duration-300 flex items-center justify-center">
                      加入购物车
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* 无搜索结果 */
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🥝</div>
            <h2 className="text-xl font-bold text-[#4a4a3a] mb-2">
              未找到 "{searchKeyword}" 相关商品
            </h2>
            <p className="text-[#8a8a7a] mb-6">
              试试搜索其他猕猴桃品种
            </p>
            
            {/* 热门推荐 */}
            <div className="max-w-3xl mx-auto">
              <h3 className="text-lg font-semibold text-[#4a4a3a] mb-4">热门推荐</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {hotRecommendations.map((product) => (
                  <Link 
                    key={product._id} 
                    to={`/product/${product._id}`}
                    className="block bg-white rounded-12 shadow-sm overflow-hidden border border-[#e5e5e5] transition-all duration-300 hover:shadow-md"
                  >
                    <div className="relative w-full aspect-square bg-[#f0f3eb] overflow-hidden">
                      <img 
                        src={product.images[0]} 
                        alt={product.name} 
                        className="w-full h-full object-cover p-4"
                      />
                    </div>
                    <div className="p-3">
                      <h4 className="text-sm font-semibold text-[#4a4a3a] line-clamp-2">
                        {product.name}
                      </h4>
                      <div className="text-sm font-bold text-[#5a7247] mt-1">
                        ¥{product.specs[0].price}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GoodsPage;