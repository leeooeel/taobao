import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// 导入组件
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import OrderList from './components/OrderList';
import OrderDetail from './components/OrderDetail';
import ProfilePage from './pages/ProfilePage';
import GoodsPage from './components/GoodsPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f8f9f5]">
        {/* 导航栏 */}
        <Navbar />
        
        {/* 主内容区 */}
        <main className="pb-16">
          <div className="max-w-1200 mx-auto px-4">
            <Routes>
              {/* 首页 - 商品列表 */}
              <Route path="/" element={<ProductList />} />
              
              {/* 商品详情 */}
              <Route path="/product/:id" element={<ProductDetail />} />
              
              {/* 商品搜索结果页 */}
              <Route path="/goods" element={<GoodsPage />} />
              
              {/* 购物车 */}
              <Route path="/cart" element={<Cart />} />
              
              {/* 结算 */}
              <Route path="/checkout" element={<Checkout />} />
              
              {/* 订单列表 */}
              <Route path="/orders" element={<OrderList />} />
              
              {/* 订单详情 */}
              <Route path="/order/:orderNumber" element={<OrderDetail />} />
              
              {/* 个人中心 */}
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </div>
        </main>
        
        {/* 新增底部配送信息栏 */}
        <div className="bg-[#5a7247] text-white py-4">
          <div className="max-w-1200 mx-auto text-center">
            <p className="font-medium">72 小时发货・坏果包赔・顺丰冷链配送</p>
          </div>
        </div>
        
        {/* 页脚 */}
        <footer className="bg-[#5a7247] py-6">
          <div className="max-w-1200 mx-auto text-center text-white">
            <p>© 2024 鲜桃园 - 版权所有</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
