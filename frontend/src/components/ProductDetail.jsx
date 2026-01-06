import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import ReviewComponent from './ReviewComponent';
import RecommendationComponent from './RecommendationComponent';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSpec, setSelectedSpec] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState(null);
  // 加入购物车成功动画
  const [showCartSuccess, setShowCartSuccess] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        // 使用mock数据
        const mockProducts = {
          // 绿心猕猴桃系列
          '1': {
            _id: '1',
            name: '新西兰进口绿心猕猴桃',
            description: '来自新西兰的优质绿心猕猴桃，果肉翠绿，酸甜多汁，富含维生素C。',
            images: [
              '/images/product/DSC_6988.JPG',
              '/images/product/DSC_6988.JPG',
              '/images/product/DSC_6988.JPG'
            ],
            specs: [
              {
                _id: 'spec1',
                name: '单果约100-120g，24个装',
                price: 128.00,
                stock: 100,
                sku: 'KIWI-GREEN-24'
              },
              {
                _id: 'spec2',
                name: '单果约100-120g，36个装',
                price: 188.00,
                stock: 80,
                sku: 'KIWI-GREEN-36'
              }
            ],
            rating: 4.8,
            salesCount: 256,
            brand: '新西兰佳沛',
            category: '猕猴桃',
            origin: '新西兰',
            harvestTime: '当季采摘',
            sweetness: '酸甜适中',
            packaging: '精美礼盒装'
          },
          '2': {
            _id: '2',
            name: '陕西徐香绿心猕猴桃',
            description: '陕西眉县优质绿心猕猴桃，果肉翠绿，酸甜多汁，富含维生素C。',
            images: [
              '/images/product/kiwi-green-1.jpg',
              '/images/product/kiwi-green-2.jpg',
              '/images/product/kiwi-green-3.jpg'
            ],
            specs: [
              {
                _id: 'spec2',
                name: '5斤装（单果80-100g）',
                price: 29.90,
                stock: 500,
                sku: 'KIWI-XUXIANG-5JIN'
              },
              {
                _id: 'spec3',
                name: '10斤装（单果80-100g）',
                price: 55.90,
                stock: 300,
                sku: 'KIWI-XUXIANG-10JIN'
              }
            ],
            rating: 4.9,
            salesCount: 1256,
            brand: '陕西眉县',
            category: '猕猴桃',
            origin: '陕西眉县',
            harvestTime: '当季采摘',
            sweetness: '甜酸爽口',
            packaging: '精品礼盒装'
          },
          
          // 红心猕猴桃系列
          '3': {
            _id: '3',
            name: '贵州红心猕猴桃',
            description: '贵州修文红心猕猴桃，果肉鲜红，甜度高，营养丰富。',
            images: [
              'https://images.unsplash.com/photo-1575543115067-3594920dc077?w=800&h=800&fit=crop&bg=ffffff',
              'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=800&h=800&fit=crop&bg=ffffff',
              'https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=800&h=800&fit=crop&bg=ffffff'
            ],
            specs: [
              {
                _id: 'spec4',
                name: '5斤装（单果70-90g）',
                price: 45.90,
                stock: 300,
                sku: 'KIWI-RED-5JIN'
              },
              {
                _id: 'spec5',
                name: '8斤装（单果70-90g）',
                price: 78.90,
                stock: 250,
                sku: 'KIWI-RED-8JIN'
              }
            ],
            rating: 4.8,
            salesCount: 3456,
            brand: '贵州修文',
            category: '猕猴桃',
            origin: '贵州修文',
            harvestTime: '当季采摘',
            sweetness: '甜度较高',
            packaging: '精美礼盒装'
          },
          
          // 黄心猕猴桃系列
          '4': {
            _id: '4',
            name: '四川黄心猕猴桃',
            description: '四川蒲江黄心猕猴桃，果肉金黄，甜度高，口感细腻。',
            images: [
              'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=800&h=800&fit=crop&bg=ffffff',
              'https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=800&h=800&fit=crop&bg=ffffff',
              'https://images.unsplash.com/photo-1575543115067-3594920dc077?w=800&h=800&fit=crop&bg=ffffff'
            ],
            specs: [
              {
                _id: 'spec10',
                name: '5斤装（单果80-100g）',
                price: 35.90,
                stock: 100,
                sku: 'KIWI-YELLOW-5JIN'
              },
              {
                _id: 'spec11',
                name: '10斤装（单果80-100g）',
                price: 68.90,
                stock: 80,
                sku: 'KIWI-YELLOW-10JIN'
              }
            ],
            rating: 4.7,
            salesCount: 5678,
            brand: '四川蒲江',
            category: '猕猴桃',
            origin: '四川蒲江',
            harvestTime: '当季采摘',
            sweetness: '甜润爽口',
            packaging: '精品礼盒装'
          },
          
          // 有机猕猴桃系列
          '5': {
            _id: '5',
            name: '有机绿心猕猴桃',
            description: '有机种植，无农药残留，果肉翠绿，酸甜可口。',
            images: [
              'https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=800&h=800&fit=crop&bg=ffffff',
              'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=800&h=800&fit=crop&bg=ffffff',
              'https://images.unsplash.com/photo-1575543115067-3594920dc077?w=800&h=800&fit=crop&bg=ffffff'
            ],
            specs: [
              {
                _id: 'spec15',
                name: '5斤装（单果90-110g）',
                price: 59.90,
                stock: 150,
                sku: 'KIWI-ORGANIC-5JIN'
              },
              {
                _id: 'spec16',
                name: '10斤装（单果90-110g）',
                price: 109.90,
                stock: 100,
                sku: 'KIWI-ORGANIC-10JIN'
              }
            ],
            rating: 4.9,
            salesCount: 6789,
            brand: '有机农场',
            category: '猕猴桃',
            origin: '有机农场',
            harvestTime: '当季采摘',
            sweetness: '酸甜平衡',
            packaging: '有机认证包装'
          },
          
          // 红阳红心猕猴桃
          '6': {
            _id: '6',
            name: '四川红阳红心猕猴桃',
            description: '四川蒲江红阳红心猕猴桃，果肉鲜红，甜度高，果香浓郁。',
            images: [
              '/images/product/kiwi-green-1.jpg',
              '/images/product/kiwi-green-2.jpg',
              '/images/product/kiwi-green-3.jpg'
            ],
            specs: [
              {
                _id: 'spec19',
                name: '5斤装（单果70-90g）',
                price: 49.90,
                stock: 100,
                sku: 'KIWI-HONGYANG-5JIN'
              }
            ],
            rating: 4.8,
            salesCount: 2345,
            brand: '四川蒲江',
            category: '猕猴桃',
            origin: '四川蒲江',
            harvestTime: '当季采摘',
            sweetness: '高甜果香',
            packaging: '高端礼盒装'
          }
        };
        
        const productData = mockProducts[id] || null;
        if (!productData) {
          throw new Error('商品不存在');
        }
        
        setProduct(productData);
        setSelectedSpec(productData.specs[0]); // 默认选中第一个规格
        setError(null);
      } catch (err) {
        setError(err.message || '获取商品详情失败');
        // console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleSpecChange = useCallback((spec) => {
    setSelectedSpec(spec);
    setQuantity(1); // 切换规格时重置数量
  }, []);

  const handleQuantityChange = useCallback((change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= selectedSpec.stock) {
      setQuantity(newQuantity);
    }
  }, [quantity, selectedSpec.stock]);

  const handleAddToCart = useCallback(async () => {
    try {
      setMessage(null);
      // 模拟添加到购物车
      // 触发加入购物车成功动画
      setShowCartSuccess(true);
      setCartBounce(true);
      setTimeout(() => setShowCartSuccess(false), 2000);
      setTimeout(() => setCartBounce(false), 500);
    } catch (err) {
      setMessage('添加到购物车失败，请重试');
      // console.error(err);
    }
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto py-8 max-w-6xl">
        <div className="bg-background-color rounded-12 shadow-sm overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* 图片加载骨架屏 */}
            <div className="space-y-4">
              <div className="relative h-[500px] overflow-hidden bg-primary-color/20 rounded-12 animate-pulse">
                <div className="w-full h-full flex items-center justify-center">
                  {/* 猕猴桃轮廓骨架 */}
                  <svg className="w-32 h-32 text-border-color/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-3-12l6 6m0-6l-6 6" />
                  </svg>
                </div>
              </div>
              
              {/* 缩略图骨架 */}
              <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="h-20 bg-primary-color/20 rounded-8 animate-pulse"></div>
                ))}
              </div>
            </div>
            
            {/* 商品信息骨架屏 */}
            <div className="space-y-6">
              <div className="h-12 bg-primary-color/20 rounded-full animate-pulse"></div>
              <div className="space-y-3">
                <div className="h-6 bg-primary-color/20 rounded-full animate-pulse w-1/3"></div>
                <div className="h-10 bg-primary-color/20 rounded-full animate-pulse w-3/4"></div>
                <div className="h-4 bg-primary-color/20 rounded-full animate-pulse w-1/2"></div>
              </div>
              <div className="h-8 bg-primary-color/20 rounded-full animate-pulse w-1/4"></div>
              <div className="space-y-4">
                <div className="h-16 bg-primary-color/20 rounded-12 animate-pulse"></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-12 bg-primary-color/20 rounded-12 animate-pulse"></div>
                  <div className="h-12 bg-primary-color/20 rounded-12 animate-pulse"></div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-6 bg-primary-color/20 rounded-full animate-pulse w-1/3"></div>
                <div className="h-14 bg-primary-color/20 rounded-12 animate-pulse"></div>
              </div>
              <div className="h-14 bg-primary-color/20 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return <div className="container mx-auto py-8 text-text-secondary">{error || '商品不存在'}</div>;
  }

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showTraceabilityModal, setShowTraceabilityModal] = useState(false);
  
  // 自动轮播逻辑
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImageIndex((prevIndex) => (prevIndex + 1) % product.images.length);
    }, 5000); // 5秒自动切换
    
    return () => clearInterval(interval);
  }, [product.images.length]);
  
  const handlePrevImage = useCallback(() => {
    setActiveImageIndex((prevIndex) => (prevIndex - 1 + product.images.length) % product.images.length);
  }, [product.images.length]);

  const handleNextImage = useCallback(() => {
    setActiveImageIndex((prevIndex) => (prevIndex + 1) % product.images.length);
  }, [product.images.length]);

  const handleTraceabilityQuery = useCallback(() => {
    // 模拟溯源查询，实际应调用API
    setShowTraceabilityModal(true);
  }, []);
  
  return (
    <div className="container mx-auto py-8 max-w-6xl">
      {/* 商品信息卡片 */}
      <div className="bg-background-color rounded-12 shadow-sm overflow-hidden mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
          {/* 商品图片轮播 */}
          <div className="space-y-4">
            {/* 主图轮播 */}
            <div className="relative h-[500px] overflow-hidden bg-white rounded-12 shadow-sm">
              {/* 主图 */}
              <img 
                src={product.images[activeImageIndex]} 
                alt={product.name} 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain p-8 transition-all duration-300 ease-in-out"
                onError={(e) => {
                  e.target.src = '/images/product/DSC_6988.JPG';
                  e.target.classList.add('image-error');
                }}
                onLoad={(e) => {
                  e.target.style.opacity = '1';
                  e.target.style.transform = 'scale(1)';
                }}
                style={{ opacity: 0, transform: 'scale(0.95)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}
              />
              
              {/* 轮播指示器 */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/30 backdrop-blur-sm text-white px-4 py-1 rounded-full text-xs font-medium">
                {activeImageIndex + 1} / {product.images.length}
              </div>
              
              {/* 左右切换按钮 */}
              <button
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center text-text-primary hover:bg-white transition-all duration-300 shadow-sm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center text-text-primary hover:bg-white transition-all duration-300 shadow-sm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            
            {/* 缩略图 */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`h-20 flex-shrink-0 overflow-hidden rounded-8 cursor-pointer transition-all duration-300 transform hover:scale-105 border-2 ${activeImageIndex === index ? 'border-secondary-color-green shadow-sm' : 'border-transparent hover:border-secondary-color-green/50'}`}
                >
                  <img 
                    src={image} 
                    alt={`${product.name} - 图片${index + 1}`} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = '/images/product/DSC_6988.JPG';
                    }}
                    onLoad={(e) => {
                      e.target.style.opacity = '1';
                      e.target.style.transform = 'scale(1)';
                    }}
                    style={{ opacity: 0, transform: 'scale(0.9)', transition: 'opacity 0.3s ease, transform 0.3s ease' }}
                  />
                </button>
              ))}
            </div>
          </div>
          
          {/* 商品信息 */}
          <div className="space-y-6">
            {/* 会员信息 */}
            <div className="flex justify-between items-center bg-primary-color/20 rounded-full px-4 py-2 mb-4">
              <div className="flex items-center gap-3">
                <div className="text-sm font-medium text-text-primary">铂金会员</div>
                <div className="text-xs bg-secondary-color-green text-white px-2 py-1 rounded-full">专属折扣</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-sm text-text-secondary">积分：<span className="text-secondary-color-green font-medium">1250</span></div>
                <button className="text-xs text-secondary-color-green hover:underline">兑换</button>
              </div>
            </div>
            
            {/* 品牌和名称 */}
            <div>
              <div className="text-sm text-secondary-color-green font-medium mb-2">
                {product.brand}
              </div>
              <h1 className="text-3xl font-semibold mb-3 text-text-primary">
                {product.name}
              </h1>
              <div className="text-sm text-text-secondary mt-1">
                产地：{product.origin}
              </div>
            </div>
            
            {/* 评分和销量 */}
            <div className="flex items-center space-x-4 pt-2 border-t border-primary-color">
              <div className="flex items-center">
                <div className="text-secondary-color-green mr-2">
                  {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
                </div>
                <span className="font-medium text-text-primary">{product.rating}</span>
              </div>
              <div className="h-4 w-px bg-primary-color"></div>
              <span className="text-text-secondary">{product.salesCount}人付款</span>
              <div className="h-4 w-px bg-primary-color"></div>
              <span className="text-text-secondary">库存充足</span>
            </div>
            
            {/* 价格信息 */}
            <div className="pt-2 border-t border-primary-color">
              <div className="flex items-end space-x-3">
                <div className="text-3xl font-bold text-text-primary">
                  ¥{selectedSpec.price.toFixed(2)}
                </div>
                <div className="text-lg text-text-secondary line-through mb-1">
                  ¥{(selectedSpec.price * 1.2).toFixed(2)}
                </div>
              </div>
            </div>
            
            {/* 规格选择 */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-text-primary">选择规格</h3>
              <div className="flex flex-wrap gap-3">
                {product.specs.map(spec => (
                  <button
                    key={spec._id}
                    onClick={() => handleSpecChange(spec)}
                    className={`px-6 py-2.5 border rounded-full hover:border-secondary-color-green transition-all duration-300 font-medium ${selectedSpec._id === spec._id 
                      ? 'border-secondary-color-green bg-secondary-color-green/10 text-secondary-color-green shadow-sm' 
                      : 'border-primary-color hover:bg-primary-color/50'}`}
                  >
                    {spec.name}
                  </button>
                ))}
              </div>
            </div>
            
            {/* 购买数量 */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-text-primary">购买数量</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-primary-color rounded-8 overflow-hidden shadow-sm">
                  <button 
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className={`w-12 h-12 flex items-center justify-center text-text-secondary hover:text-secondary-color-green transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-color/50`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
                    </svg>
                  </button>
                  <input 
                    type="number" 
                    min="1" 
                    max={selectedSpec.stock} 
                    value={quantity} 
                    onChange={(e) => {
                      const value = parseInt(e.target.value) || 1;
                      setQuantity(Math.min(Math.max(1, value), selectedSpec.stock));
                    }}
                    className="w-16 h-12 text-center border-x border-primary-color focus:outline-none focus:ring-2 focus:ring-secondary-color-green focus:border-transparent"
                  />
                  <button 
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= selectedSpec.stock}
                    className={`w-12 h-12 flex items-center justify-center text-text-secondary hover:text-secondary-color-green transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-color/50`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </button>
                </div>
                <span className="text-text-secondary">库存：{selectedSpec.stock}件</span>
              </div>
            </div>
            
            {/* 溯源码查询 */}
            <div className="pt-4 border-t border-primary-color space-y-3">
              <h3 className="text-lg font-semibold text-text-primary">商品溯源</h3>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="输入溯源码查询"
                  className="flex-1 px-4 py-2.5 border border-primary-color rounded-full focus:outline-none focus:ring-2 focus:ring-secondary-color-green focus:border-transparent"
                />
                <button 
                  className="px-6 py-2.5 bg-secondary-color-green text-white rounded-full hover:bg-secondary-color-green/90 transition-all duration-300"
                  onClick={handleTraceabilityQuery}
                >
                  查询
                </button>
              </div>
              <div className="text-xs text-text-secondary text-center mt-2">
                或点击右侧扫码按钮查询
              </div>
            </div>
            
            {/* 操作按钮 */}
            <div className="pt-4 border-t border-primary-color space-y-3">
              <div className="flex gap-3">
                <button 
                  className="flex-1 bg-secondary-color-green text-white py-3.5 rounded-full font-semibold hover:bg-secondary-color-green/90 transition-all duration-300 transform hover:translate-y-[-1px] hover:shadow-sm flex items-center justify-center space-x-2"
                  onClick={handleAddToCart}
                >
                  <svg className={`w-5 h-5 ${cartBounce ? 'animate-bounce' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <span>加入购物车</span>
                </button>
                <button 
                  className="flex-1 bg-white text-secondary-color-green border border-secondary-color-green py-3.5 rounded-full font-semibold hover:bg-secondary-color-green/5 transition-all duration-300 transform hover:translate-y-[-1px] hover:shadow-sm flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>立即购买</span>
                </button>
              </div>
              
              {/* 消息提示 */}
              {message && (
                <div className="mt-4 p-3 rounded-8 bg-secondary-color-green/10 border border-secondary-color-green/20 text-secondary-color-green flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{message}</span>
                </div>
              )}
            </div>
            
            {/* 专属客服入口 */}
            <div className="pt-4 border-t border-primary-color">
              <button className="w-full flex items-center justify-center gap-3 bg-primary-color/20 hover:bg-primary-color/40 transition-colors rounded-full py-3">
                <svg className="w-5 h-5 text-secondary-color-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span className="font-medium text-text-primary">会员专属客服</span>
              </button>
            </div>
            
            {/* 加入购物车成功弹窗 */}
            {showCartSuccess && (
              <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-12 shadow-sm p-6 w-80 z-50 transition-all duration-300">
                <div className="flex flex-col items-center space-y-4">
                  <div className="w-16 h-16 bg-secondary-color-green/10 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-secondary-color-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-text-primary">加入成功</h3>
                    <p className="text-text-secondary mt-1">商品已成功添加到购物车</p>
                  </div>
                  <button 
                    className="w-full bg-secondary-color-green text-white py-2 rounded-full font-medium hover:bg-secondary-color-green/90 transition-colors"
                    onClick={() => setShowCartSuccess(false)}
                  >
                    继续购物
                  </button>
                </div>
              </div>
            )}
            
            {/* 半透明遮罩 */}
            {showCartSuccess && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"></div>
            )}
            
            {/* 溯源信息弹窗 */}
            {showTraceabilityModal && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-16 shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                  {/* 弹窗头部 */}
                  <div className="p-6 border-b border-primary-color flex justify-between items-center">
                    <h2 className="text-2xl font-semibold text-text-primary">商品溯源信息</h2>
                    <button 
                      onClick={() => setShowTraceabilityModal(false)}
                      className="text-text-secondary hover:text-text-primary transition-colors"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  
                  {/* 弹窗内容 */}
                  <div className="p-6 space-y-6">
                    {/* 溯源码信息 */}
                    <div className="bg-primary-color/20 rounded-12 p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="text-sm text-text-secondary">溯源码</div>
                          <div className="text-lg font-medium text-text-primary mt-1">KIWI-2024-12345678</div>
                        </div>
                        <div className="bg-white px-4 py-1 rounded-full text-sm font-medium text-secondary-color-green">
                          验证通过
                        </div>
                      </div>
                    </div>
                    
                    {/* 产地信息 */}
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-4">产地信息</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-primary-color/20 rounded-12 p-4">
                          <div className="text-sm text-text-secondary">种植地块</div>
                          <div className="text-md font-medium text-text-primary mt-1">新西兰阳光果园 A地块</div>
                        </div>
                        <div className="bg-primary-color/20 rounded-12 p-4">
                          <div className="text-sm text-text-secondary">采摘时间</div>
                          <div className="text-md font-medium text-text-primary mt-1">2024-12-01 08:30</div>
                        </div>
                        <div className="bg-primary-color/20 rounded-12 p-4">
                          <div className="text-sm text-text-secondary">采摘工人</div>
                          <div className="text-md font-medium text-text-primary mt-1">张师傅</div>
                        </div>
                        <div className="bg-primary-color/20 rounded-12 p-4">
                          <div className="text-sm text-text-secondary">质检报告</div>
                          <button className="text-secondary-color-green hover:underline text-sm mt-1">查看报告</button>
                        </div>
                      </div>
                    </div>
                    
                    {/* 物流轨迹 */}
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-4">物流轨迹</h3>
                      <div className="space-y-4">
                        {[
                          { time: '2024-12-03 14:30', location: '北京朝阳区配送中心', status: '已签收' },
                          { time: '2024-12-03 10:15', location: '北京朝阳区配送站', status: '配送中' },
                          { time: '2024-12-02 18:45', location: '北京分拣中心', status: '已分拣' },
                          { time: '2024-12-01 20:30', location: '上海浦东机场', status: '已发货' }
                        ].map((item, index) => (
                          <div key={index} className="flex gap-4">
                            <div className="flex flex-col items-center">
                              <div className="w-3 h-3 rounded-full bg-secondary-color-green"></div>
                              {index < 3 && <div className="flex-1 w-px bg-primary-color"></div>}
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-center">
                                <div className="text-md font-medium text-text-primary">{item.status}</div>
                                <div className="text-sm text-text-secondary">{item.time}</div>
                              </div>
                              <div className="text-sm text-text-secondary mt-1">{item.location}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* 产地可视化 */}
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-4">产地可视化</h3>
                      <div className="rounded-12 overflow-hidden bg-primary-color/20">
                        <img 
                          src="https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=800&h=400&fit=crop" 
                          alt="产地农场" 
                          className="w-full h-60 object-cover"
                        />
                        <div className="p-4">
                          <div className="text-sm text-text-secondary">点击查看农场360°全景</div>
                          <button className="text-secondary-color-green hover:underline text-sm mt-1">查看全景</button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* 弹窗底部 */}
                  <div className="p-6 border-t border-primary-color flex justify-end">
                    <button 
                      onClick={() => setShowTraceabilityModal(false)}
                      className="px-6 py-2.5 bg-secondary-color-green text-white rounded-full hover:bg-secondary-color-green/90 transition-all duration-300"
                    >
                      关闭
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* 品质说明模块 */}
      <div className="bg-background-color rounded-12 shadow-sm overflow-hidden mb-12 p-8">
        <h2 className="text-2xl font-semibold mb-6 text-text-primary">品质说明</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { 
              icon: '🍃', 
              title: '采摘标准', 
              desc: '严格按照成熟度采摘，确保每一颗水果的最佳口感和营养' 
            },
            { 
              icon: '❄️', 
              title: '储存方式', 
              desc: '全程冷链运输，专业储存条件，保持水果新鲜度' 
            },
            { 
              icon: '🚚', 
              title: '物流时效', 
              desc: '产地直供，快速配送，确保新鲜直达您的手中' 
            }
          ].map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 bg-white rounded-12 shadow-sm hover:shadow-sm transition-all duration-300">
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-text-primary">{item.title}</h3>
              <p className="text-text-secondary">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* 商品详情 */}
      <div className="bg-background-color rounded-12 shadow-sm overflow-hidden mb-12 p-8">
        <h2 className="text-2xl font-semibold mb-6 text-text-primary">商品详情</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 产品描述 */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <p className="text-text-secondary leading-relaxed">
                {product.description}
              </p>
            </div>
            
            {/* 产品特点 */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-text-primary">产品特点</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: '新鲜采摘', desc: '严格筛选，保证每一个猕猴桃的新鲜度' },
                  { title: '富含营养', desc: '富含维生素C和多种矿物质' },
                  { title: '酸甜可口', desc: '口感细腻，酸甜适中，老少皆宜' },
                  { title: '独立包装', desc: '独立包装，方便储存和携带' }
                ].map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-white rounded-8 shadow-sm hover:shadow-sm transition-all duration-300">
                    <div className="mt-1 text-secondary-color-green">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-text-primary">{feature.title}</h4>
                      <p className="text-sm text-text-secondary">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* 食用方法 */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-text-primary">食用方法</h3>
              <div className="p-6 bg-white rounded-8 shadow-sm">
                <p className="text-text-secondary leading-relaxed">
                  常温放置2-3天，待果实变软后即可食用。可直接削皮食用，或用于制作果汁、沙拉等。
                </p>
              </div>
            </div>
          </div>
          
          {/* 右侧信息 */}
          <div className="space-y-6">
            {/* 商品参数 */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-text-primary">商品参数</h3>
              <div className="bg-white rounded-8 shadow-sm p-4 space-y-3">
                {[
                  { label: '品牌', value: product.brand },
                  { label: '产地', value: product.origin },
                  { label: '类别', value: product.category },
                  { label: '保质期', value: '15天' },
                  { label: '存储方式', value: '冷藏' }
                ].map((param, index) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-text-secondary">{param.label}</span>
                    <span className="font-medium text-text-primary">{param.value}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* 购买保障 */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-text-primary">购买保障</h3>
              <div className="space-y-3">
                {[
                  '7天无理由退换货',
                  '正品保障',
                  '闪电发货',
                  '假一赔十',
                  '专业客服支持'
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3 text-text-secondary">
                    <div className="text-secondary-color-green">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 相似商品推荐 */}
      <RecommendationComponent productId={product._id} currentProduct={product} type="similar" />
      
      {/* 用户评价 */}
      <ReviewComponent productId={product._id} />
    </div>
  );
};

export default React.memo(ProductDetail);