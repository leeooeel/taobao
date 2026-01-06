import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // 模拟登录状态
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showMiniCart, setShowMiniCart] = useState(false); // 迷你购物车显示状态
  const [isSearchFocused, setIsSearchFocused] = useState(false); // 搜索框聚焦状态
  const [showMobileSearch, setShowMobileSearch] = useState(false); // 移动端搜索展开状态
  const [isScrolled, setIsScrolled] = useState(false); // 滚动状态
  const searchRef = useRef(null);
  const miniCartRef = useRef(null);
  const mobileSearchRef = useRef(null);
  
  // 监听滚动事件，动态改变导航栏样式
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // 模拟购物车数据
  const cartItems = [
    {
      _id: 'cartItem1',
      product: {
        _id: '1',
        name: '陕西徐香绿心猕猴桃',
        images: ['https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=220&h=220&fit=crop&bg=ffffff'],
        price: 29.90
      },
      quantity: 2,
      specName: '5斤装（单果80-100g）'
    },
    {
      _id: 'cartItem2',
      product: {
        _id: '2',
        name: '四川黄心猕猴桃',
        images: ['https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=220&h=220&fit=crop&bg=ffffff'],
        price: 35.90
      },
      quantity: 1,
      specName: '5斤装（单果80-100g）'
    },
    {
      _id: 'cartItem3',
      product: {
        _id: '3',
        name: '贵州红心猕猴桃',
        images: ['https://images.unsplash.com/photo-1575543115067-3594920dc077?w=220&h=220&fit=crop&bg=ffffff'],
        price: 45.90
      },
      quantity: 1,
      specName: '5斤装（单果70-90g）'
    }
  ];
  
  // 计算购物车总金额
  const cartTotal = cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  
  // 点击外部关闭迷你购物车
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (miniCartRef.current && !miniCartRef.current.contains(event.target)) {
        setShowMiniCart(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  // 切换迷你购物车显示状态
  const toggleMiniCart = () => {
    setShowMiniCart(!showMiniCart);
  };
  
  // 切换移动端搜索展开状态
  const toggleMobileSearch = () => {
    setShowMobileSearch(!showMobileSearch);
  };
  
  const userName = isLoggedIn ? '张三' : '';
  
  // 模拟搜索联想数据 - 猕猴桃相关
  const mockSuggestions = [
    '徐香猕猴桃 5斤', '翠香猕猴桃 3斤', '红阳猕猴桃 5斤', 
    '绿心猕猴桃 10斤', '黄心猕猴桃 5斤', '红心猕猴桃 8斤',
    '陕西猕猴桃 礼盒装', '四川猕猴桃 有机', '贵州猕猴桃 新鲜', 
    '有机猕猴桃 12个'
  ];
  
  // 处理搜索输入变化
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    
    // 模拟API请求延迟
    const timer = setTimeout(() => {
      const filteredSuggestions = mockSuggestions.filter(item => 
        item.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 10);
      setSuggestions(filteredSuggestions);
      setShowSuggestions(true);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [searchQuery]);
  
  // 处理搜索提交
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // 跳转到搜索结果页
      window.location.href = `/goods?keyword=${encodeURIComponent(searchQuery.trim())}`;
      setShowSuggestions(false);
      setShowMobileSearch(false);
    }
  };
  
  // 处理联想项点击
  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    // 直接跳转到搜索结果页
    window.location.href = `/goods?keyword=${encodeURIComponent(suggestion)}`;
    setShowSuggestions(false);
    setShowMobileSearch(false);
  };
  
  return (
    <nav role="navigation" aria-label="主导航" className={`sticky top-0 z-50 border-b border-[#c2d8b9] transition-all duration-300 ${isScrolled ? 'h-[56px] shadow-md bg-white' : 'h-[60px] shadow-sm bg-[#fdfcf9]'}`}>
      {/* 顶部导航栏 */}
      <div className="max-w-1200 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[60px]">
          {/* 左侧：品牌Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              {/* 渐变绿线条风格猕猴桃图标 */}
              <div className="text-2xl">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="url(#kiwi-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <defs>
                    <linearGradient id="kiwi-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8cab68" />
                      <stop offset="100%" stopColor="#65a30d" />
                    </linearGradient>
                  </defs>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 12a4 4 0 0 1 8 0" />
                  <path d="M12 8a4 4 0 0 1 0 8" />
                </svg>
              </div>
              {/* 深棕衬线字体 */}
              <span className="text-lg font-semibold text-[#4a4a3a] font-serif">鲜桃园</span>
            </Link>
          </div>
          
          {/* 中间：搜索框 - 桌面端 */}
          <div className="hidden md:flex items-center w-[60%]" ref={searchRef}>
            <form onSubmit={handleSearch} className="relative flex-1" aria-label="搜索表单">
              <label htmlFor="search-input" className="sr-only">搜索猕猴桃品种</label>
              <div className="relative flex items-center">
                {/* 搜索图标 */}
                <div className="absolute left-3 text-[#8a8a7a]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input 
                  id="search-input"
                  type="text" 
                  placeholder="搜索猕猴桃：徐香 / 翠香 / 红阳"
                  aria-label="搜索猕猴桃品种"
                  className={`w-full pl-10 pr-4 py-2 text-base text-[#4a4a3a] bg-transparent border-none border-b-2 transition-all duration-300 focus:outline-none focus:border-[#5a7247] placeholder-[#8a8a7a] ${isSearchFocused ? 'border-[#5a7247]' : 'border-[#c2d8b9]'}`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => {
                    setIsSearchFocused(true);
                    if (searchQuery.trim()) {
                      setShowSuggestions(true);
                    }
                  }}
                  onBlur={() => {
                    setIsSearchFocused(false);
                    // 延迟关闭，以便点击联想项
                    setTimeout(() => setShowSuggestions(false), 200);
                  }}
                />
              </div>
              
              {/* 搜索联想建议 */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute left-0 right-0 mt-1 bg-white rounded-lg shadow-md border border-[#c2d8b9] z-50 transition-all duration-300">
                  <ul className="max-h-60 overflow-y-auto">
                    {suggestions.map((suggestion, index) => (
                      <li 
                        key={index}
                        className="px-4 py-3 hover:bg-[#c2d8b9] cursor-pointer transition-colors duration-300 text-[#4a4a3a] hover:text-[#3f6212]"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-3 text-[#8a8a7a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                          <span>{suggestion}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </form>
          </div>
          
          {/* 右侧：功能入口 - 桌面端 */}
          <div className="flex items-center space-x-6">
            {/* 当季新品提示 */}
            <div className="hidden md:flex items-center space-x-2">
              <div className="bg-[#c2d8b9] text-[#3f6212] text-xs px-2.5 py-0.5 rounded-8 font-medium">当季新品</div>
            </div>
            
            {/* 购物车 - 购物篮样式 */}
            <div className="relative" ref={miniCartRef}>
              <button 
                className="relative flex items-center space-x-2 text-[#4a4a3a] hover:text-[#5a7247] transition-all duration-300 transform hover:scale-105"
                onClick={toggleMiniCart}
                aria-label={`购物车，共有 ${cartItems.length} 件商品`}
              >
                {/* 购物篮图标 */}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="hidden md:inline text-sm font-medium">购物车</span>
                {/* 购物车数字角标 */}
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#3f6212] text-white text-xs font-medium rounded-full flex items-center justify-center transition-all duration-300">{cartItems.length}</span>
              </button>
              
              {/* 购物车弹出层 */}
              {showMiniCart && (
                <div className="absolute right-0 top-full mt-2.5 w-[320px] bg-white rounded-12 shadow-md border border-[#c2d8b9] z-50 transition-all duration-300 opacity-0 translate-y-[-10px] animate-fadeInDown" style={{ animationFillMode: 'forwards' }}>
                  <div className="p-4">
                    {/* 顶部：标题 + 关闭按钮 */}
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-[#4a4a3a]">我的购物车</h3>
                      <button 
                        className="text-[#8a8a7a] hover:text-[#5a7247] transition-colors duration-300"
                        onClick={() => setShowMiniCart(false)}
                        aria-label="关闭购物车"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    
                    {/* 未登录状态 */}
                    {!isLoggedIn ? (
                      <div className="text-center py-8 text-[#8a8a7a]">
                        <div className="text-5xl mb-4">🥝</div>
                        <p className="text-sm mb-4">请登录后查看购物车</p>
                        <Link to="/login" className="text-[#5a7247] hover:underline transition-colors duration-300">
                          立即登录
                        </Link>
                      </div>
                    ) : cartItems.length === 0 ? (
                      /* 空购物车状态 */
                      <div className="text-center py-8 text-[#8a8a7a]">
                        <div className="text-5xl mb-4">🥝</div>
                        <p className="text-sm mb-4">暂无商品，去选购</p>
                        <Link to="/" className="text-[#5a7247] hover:underline transition-colors duration-300">
                          去选购
                        </Link>
                      </div>
                    ) : (
                      /* 商品列表 */
                      <div className="max-h-[400px] overflow-y-auto pr-1">
                        {/* 商品项 */}
                        {cartItems.slice(0, 4).map((item, index) => (
                          <div 
                            key={item._id} 
                            className={`flex items-center space-x-3 p-3 hover:bg-[#fdfcf9] rounded-lg transition-colors duration-300 ${index < cartItems.slice(0, 4).length - 1 ? 'border-b border-[#e5e5e5]' : ''}`}
                          >
                            {/* 商品图片 */}
                            <div className="w-16 h-16 bg-[#f0f3eb] rounded-8 flex items-center justify-center overflow-hidden flex-shrink-0">
                              <img 
                                src={item.product.images[0]} 
                                alt={item.product.name} 
                                className="w-full h-full object-contain p-2"
                              />
                            </div>
                            
                            {/* 商品信息 */}
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-medium text-[#4a4a3a] line-clamp-2">
                                {item.product.name}
                              </h4>
                              <p className="text-xs text-[#8a8a7a] mt-1">
                                {item.specName}
                              </p>
                              <div className="flex items-center justify-between mt-2">
                                <span className="text-sm font-semibold text-[#5a7247]">¥{item.product.price}</span>
                                <span className="text-xs text-[#8a8a7a]">×{item.quantity}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* 底部：总价 + 操作按钮 */}
                    {isLoggedIn && cartItems.length > 0 && (
                      <div className="border-t border-[#c2d8b9] mt-4 pt-4">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-lg font-semibold text-[#5a7247]">合计：¥{cartTotal.toFixed(2)}</span>
                        </div>
                        
                        <div className="flex justify-between items-center space-x-3">
                          <Link 
                            to="/cart" 
                            className="text-[#5a7247] hover:underline transition-colors duration-300 text-sm"
                          >
                            查看全部
                          </Link>
                          <div className="flex space-x-2">
                            <Link 
                              to="/checkout" 
                              className="px-5 py-2 bg-gradient-to-r from-[#8cab68] to-[#65a30d] text-white rounded-8 hover:opacity-90 transition-colors duration-300 text-sm"
                            >
                              去结算
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            {/* 登录/注册 */}
            {isLoggedIn ? (
              <div className="flex items-center space-x-3">
                <span className="text-[#4a4a3a] font-medium text-sm">{userName}</span>
                <button 
                  className="text-sm text-[#8a8a7a] hover:text-[#5a7247] hover:underline transition-colors duration-300"
                  onClick={() => setIsLoggedIn(false)}
                >
                  退出
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-sm text-[#4a4a3a] hover:text-[#5a7247] hover:underline transition-colors duration-300">
                  登录
                </Link>
                <Link to="/register" className="text-sm text-[#4a4a3a] hover:text-[#5a7247] hover:underline transition-colors duration-300">
                  注册
                </Link>
              </div>
            )}
            
            {/* 移动端搜索按钮 */}
            <div className="md:hidden">
              <button 
                className="text-[#4a4a3a] hover:text-[#5a7247] transition-colors duration-300"
                onClick={toggleMobileSearch}
                aria-label="打开搜索"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* 移动端搜索栏 - 全屏展开 */}
      {showMobileSearch && (
        <div className="fixed top-0 left-0 right-0 bg-[#fdfcf9] z-50 border-b border-[#c2d8b9] shadow-md animate-fadeIn" ref={mobileSearchRef}>
          <div className="max-w-1200 mx-auto px-4 py-3">
            <form onSubmit={handleSearch} className="relative" aria-label="搜索表单">
              <div className="flex items-center">
                <button 
                  type="button" 
                  className="mr-3 text-[#4a4a3a] hover:text-[#5a7247] transition-colors duration-300"
                  onClick={toggleMobileSearch}
                  aria-label="关闭搜索"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <input 
                  type="text" 
                  placeholder="搜索猕猴桃：徐香 / 翠香 / 红阳"
                  aria-label="搜索猕猴桃品种"
                  className="flex-1 px-4 py-2 text-base text-[#4a4a3a] bg-transparent border-none border-b-2 border-[#5a7247] focus:outline-none focus:border-[#5a7247] placeholder-[#8a8a7a]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => {
                    if (searchQuery.trim()) {
                      setShowSuggestions(true);
                    }
                  }}
                  autoFocus
                />
                <button 
                  type="submit" 
                  className="ml-3 text-[#5a7247] hover:text-[#65a30d] transition-colors duration-300"
                  aria-label="搜索"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
              
              {/* 移动端搜索联想 */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-md border border-[#c2d8b9] z-50 transition-all duration-300">
                  <ul className="max-h-60 overflow-y-auto">
                    {suggestions.map((suggestion, index) => (
                      <li 
                        key={index}
                        className="px-4 py-3 hover:bg-[#c2d8b9] cursor-pointer transition-colors duration-300 text-[#4a4a3a] hover:text-[#3f6212]"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-3 text-[#8a8a7a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                          <span>{suggestion}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
