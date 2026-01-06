import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Cart = () => {
  const [cart, setCart] = useState({ items: [], totalAmount: 0 });
  const [selectedItems, setSelectedItems] = useState([]);
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  // 确认删除弹窗
  const [confirmDelete, setConfirmDelete] = useState(null);
  // 空购物车插画状态
  const [isCartEmpty, setIsCartEmpty] = useState(false);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        setLoading(true);
        // 使用mock数据
        const mockCart = {
          _id: 'cart1',
          user: 'user1',
          items: [
            {
              _id: 'cartItem1',
              product: {
                _id: '1',
                name: '新西兰进口绿心猕猴桃',
                images: ['https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=220&h=220&fit=crop&bg=ffffff']
              },
              specId: 'spec1',
              specName: '单果约100-120g，24个装',
              quantity: 2,
              price: 128.00,
              sku: 'KIWI-GREEN-24'
            },
            {
              _id: 'cartItem2',
              product: {
                _id: '2',
                name: '陕西徐香绿心猕猴桃',
                images: ['https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=220&h=220&fit=crop&bg=ffffff']
              },
              specId: 'spec2',
              specName: '5斤装（单果80-100g）',
              quantity: 1,
              price: 29.90,
              sku: 'KIWI-XUXIANG-5JIN'
            },
            {
              _id: 'cartItem3',
              product: {
                _id: '3',
                name: '贵州红心猕猴桃',
                images: ['https://images.unsplash.com/photo-1575543115067-3594920dc077?w=220&h=220&fit=crop&bg=ffffff']
              },
              specId: 'spec3',
              specName: '5斤装（单果70-90g）',
              quantity: 3,
              price: 45.90,
              sku: 'KIWI-RED-5JIN'
            },
            {
              _id: 'cartItem4',
              product: {
                _id: '4',
                name: '四川黄心猕猴桃',
                images: ['https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=220&h=220&fit=crop&bg=ffffff']
              },
              specId: 'spec4',
              specName: '5斤装（单果80-100g）',
              quantity: 1,
              price: 35.90,
              sku: 'KIWI-YELLOW-5JIN'
            }
          ],
          totalAmount: 326.40,
          updatedAt: new Date()
        };
        
        setCart(mockCart);
        // 默认不选中任何商品
        setSelectedItems([]);
        setIsAllSelected(false);
        setError(null);
      } catch (err) {
        setError('获取购物车失败');
        // console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  // 计算选中商品的总金额
  const calculateSelectedTotal = () => {
    return cart.items
      .filter(item => selectedItems.includes(item._id))
      .reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // 全选/取消全选
  const handleSelectAll = () => {
    if (isAllSelected) {
      setSelectedItems([]);
      setIsAllSelected(false);
    } else {
      const allItemIds = cart.items.map(item => item._id);
      setSelectedItems(allItemIds);
      setIsAllSelected(true);
    }
  };

  // 单选商品
  const handleSelectItem = (itemId) => {
    setSelectedItems(prev => {
      if (prev.includes(itemId)) {
        const newSelected = prev.filter(id => id !== itemId);
        setIsAllSelected(newSelected.length === cart.items.length);
        return newSelected;
      } else {
        const newSelected = [...prev, itemId];
        setIsAllSelected(newSelected.length === cart.items.length);
        return newSelected;
      }
    });
  };

  const handleUpdateQuantity = async (itemId, change) => {
    try {
      // 模拟更新购物车
      setCart(prevCart => {
        const updatedItems = prevCart.items.map(item => {
          if (item._id === itemId) {
            const newQuantity = Math.max(1, item.quantity + change);
            return { ...item, quantity: newQuantity };
          }
          return item;
        });
        
        const newTotalAmount = updatedItems.reduce(
          (total, item) => total + (item.price * item.quantity),
          0
        );
        
        return { ...prevCart, items: updatedItems, totalAmount: newTotalAmount };
      });
    } catch (err) {
      setMessage('更新购物车失败');
      // console.error(err);
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      // 显示确认删除弹窗
      setConfirmDelete(itemId);
    } catch (err) {
      setMessage('移除商品失败');
      // console.error(err);
    }
  };

  const confirmRemoveItem = async () => {
    try {
      if (confirmDelete) {
        // 模拟移除商品
        setCart(prevCart => {
          const updatedItems = prevCart.items.filter(item => item._id !== confirmDelete);
          const newTotalAmount = updatedItems.reduce(
            (total, item) => total + (item.price * item.quantity),
            0
          );
          
          return { ...prevCart, items: updatedItems, totalAmount: newTotalAmount };
        });
        
        setMessage('商品已移除');
        setTimeout(() => setMessage(null), 3000);
        setConfirmDelete(null);
      }
    } catch (err) {
      setMessage('移除商品失败');
      // console.error(err);
    }
  };

  const cancelRemoveItem = () => {
    setConfirmDelete(null);
  };

  const handleClearCart = async () => {
    try {
      // 模拟清空购物车
      setCart({ items: [], totalAmount: 0 });
      setMessage('购物车已清空');
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage('清空购物车失败');
      // console.error(err);
    }
  };

  if (loading) {
    return <div className="container mx-auto py-8">加载中...</div>;
  }

  if (error) {
    return <div className="container mx-auto py-8 text-[#FF4400]">{error}</div>;
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8 text-center text-green-800">我的购物车</h1>
      
      {/* 优惠提示 */}
      <div className="mb-4 bg-green-50 border-l-4 border-green-600 p-3 rounded">
        <p className="text-green-700 font-medium">🎁 专享优惠：全场满300减50，满500减100</p>
      </div>
      
      {message && (
        <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 flex items-center space-x-2 animate-fade-in">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>{message}</span>
        </div>
      )}
      
      {cart.items.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          {/* 空购物车插画 */}
          <div className="mb-6 flex justify-center">
            <div className="w-48 h-48 bg-green-50 rounded-full flex items-center justify-center">
              <svg className="w-24 h-24 text-green-600/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-green-800 mb-2">购物车是空的</h2>
          <p className="text-gray-600 mb-6">快去选购新鲜的猕猴桃吧！</p>
          <Link to="/" className="inline-block bg-gradient-to-r from-green-500 to-green-700 text-white px-8 py-3 rounded font-semibold hover:from-green-600 hover:to-green-800 transition-all duration-300 transform hover:translate-y-[-1px] hover:shadow-md">
            去选购
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 购物车商品列表 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              {/* 全选和商品列标题 */}
              <div className="p-6 bg-green-50 border-b flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    checked={isAllSelected} 
                    onChange={handleSelectAll} 
                    className="w-5 h-5 text-green-700 border-green-700 rounded focus:ring-green-700"
                  />
                  <span className="font-medium text-green-800">全选</span>
                </div>
                <div className="flex-1 text-green-800">商品信息</div>
                <div className="w-24 text-center text-green-800">单价</div>
                <div className="w-32 text-center text-green-800">数量</div>
                <div className="w-16 text-center text-green-800">操作</div>
              </div>
              
              {/* 商品列表 */}
              {cart.items.map(item => (
                <div key={item._id} className="p-6 border-b last:border-b-0 hover:bg-green-50 transition-colors">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                    {/* 选择框 */}
                    <div className="md:col-span-1 flex items-center justify-center">
                      <input 
                        type="checkbox" 
                        checked={selectedItems.includes(item._id)} 
                        onChange={() => handleSelectItem(item._id)} 
                        className="w-5 h-5 text-green-700 border-green-700 rounded focus:ring-green-700"
                      />
                    </div>
                    
                    {/* 商品图片 */}
                    <div className="md:col-span-1">
                      <div className="h-28 overflow-hidden bg-gray-100 rounded-lg shadow-sm">
                        <img 
                          src={item.product.images[0]} 
                          alt={item.product.name} 
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                        />
                      </div>
                    </div>
                    
                    {/* 商品信息 */}
                    <div className="md:col-span-5 space-y-2">
                      <Link to={`/product/${item.product._id}`} className="text-lg font-semibold text-green-800 hover:text-green-700 transition-colors line-clamp-2">
                        {item.product.name}
                      </Link>
                      <div className="text-gray-500 text-sm">{item.specName}</div>
                    </div>
                    
                    {/* 商品价格 */}
                    <div className="md:col-span-2 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="text-green-700 font-bold text-lg">¥{item.price}</div>
                        <div className="text-gray-400 line-through text-sm">¥{(item.price * 1.2).toFixed(2)}</div>
                      </div>
                    </div>
                    
                    {/* 数量控制 */}
                    <div className="md:col-span-2 flex items-center justify-center">
                      <div className="flex items-center border rounded overflow-hidden shadow-sm">
                        <button 
                          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-green-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-50"
                          onClick={() => handleUpdateQuantity(item._id, -1)}
                          disabled={item.quantity <= 1}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
                          </svg>
                        </button>
                        <input 
                          type="number" 
                          min="1" 
                          value={item.quantity} 
                          onChange={(e) => {
                            const value = parseInt(e.target.value) || 1;
                            handleUpdateQuantity(item._id, value - item.quantity);
                          }}
                          className="w-16 h-10 text-center border-x focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                        <button 
                          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-green-700 transition-all duration-300 hover:bg-green-50"
                          onClick={() => handleUpdateQuantity(item._id, 1)}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    
                    {/* 删除按钮 */}
                    <div className="md:col-span-1 flex items-center justify-center">
                      <button 
                        className="text-red-500 hover:text-red-700 transition-colors hover:bg-red-50 p-2 rounded-full"
                        onClick={() => handleRemoveItem(item._id)}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 flex justify-between">
              <Link to="/" className="inline-block bg-gray-100 text-gray-800 px-6 py-3 rounded font-medium hover:bg-gray-200 transition-colors">
                继续购物
              </Link>
              <button 
                className="inline-block bg-gray-100 text-red-600 px-6 py-3 rounded font-medium hover:bg-gray-200 transition-colors"
                onClick={handleClearCart}
              >
                清空购物车
              </button>
            </div>
          </div>
          
          {/* 购物车结算 */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 sticky top-8">
                  <h2 className="text-xl font-bold mb-6 text-green-800">结算信息</h2>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-gray-600">
                      <span>已选商品</span>
                      <span>{selectedItems.length} 件</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>商品数量</span>
                      <span>{cart.items.filter(item => selectedItems.includes(item._id)).reduce((total, item) => total + item.quantity, 0)} 件</span>
                    </div>
                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex justify-between items-baseline">
                        <span className="text-lg text-green-800">实付金额</span>
                        <span className="text-3xl font-bold text-green-700">¥{calculateSelectedTotal().toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <Link 
                      to="/checkout" 
                      className={`block w-full py-3 rounded font-semibold transition-all duration-300 transform hover:translate-y-[-1px] hover:shadow-md text-center ${selectedItems.length > 0 ? 'bg-gradient-to-r from-green-500 to-green-700 text-white hover:from-green-600 hover:to-green-800' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                      onClick={(e) => {
                        if (selectedItems.length === 0) {
                          e.preventDefault();
                          setMessage('请选择要结算的商品');
                          setTimeout(() => setMessage(null), 3000);
                        }
                      }}
                    >
                      去结算
                    </Link>
                  </div>
                </div>
              </div>
        </div>
      )}
      
      {/* 确认删除弹窗 */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-lg shadow-lg p-8 w-96 animate-scale-in">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">确认删除</h3>
              <p className="text-gray-600">您确定要删除该商品吗？</p>
              <div className="flex gap-3 mt-6">
                <button 
                  className="flex-1 bg-gray-100 text-gray-800 py-2.5 rounded font-medium hover:bg-gray-200 transition-colors"
                  onClick={cancelRemoveItem}
                >
                  取消
                </button>
                <button 
                  className="flex-1 bg-red-600 text-white py-2.5 rounded font-medium hover:bg-red-700 transition-colors"
                  onClick={confirmRemoveItem}
                >
                  确认删除
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
