import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderAPI } from '../services/api';

const Checkout = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // 默认收货地址
  const [shippingInfo, setShippingInfo] = useState({
    id: 'addr1',
    name: '张三',
    phone: '13800138000',
    province: '广东省',
    city: '深圳市',
    district: '南山区',
    address: '科技园南区高新南一道1号',
    isDefault: true
  });
  const [paymentMethod, setPaymentMethod] = useState('微信支付');
  const [message, setMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // 地址编辑弹窗
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  // 地址列表
  const [addressList, setAddressList] = useState([
    {
      id: 'addr1',
      name: '张三',
      phone: '13800138000',
      province: '广东省',
      city: '深圳市',
      district: '南山区',
      address: '科技园南区高新南一道1号',
      isDefault: true
    },
    {
      id: 'addr2',
      name: '李四',
      phone: '13900139000',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      address: '建国路88号',
      isDefault: false
    }
  ]);

  useEffect(() => {
    const fetchOrderSummary = async () => {
      try {
        setLoading(true);
        // 使用mock数据 - 多品类商品
        const mockOrder = {
          items: [
            {
              _id: 'cartItem1',
              product: {
                _id: '1',
                name: '新西兰进口绿心猕猴桃',
                images: ['https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=200&h=200&fit=crop&bg=ffffff']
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
                images: ['https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=200&h=200&fit=crop&bg=ffffff']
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
                images: ['https://images.unsplash.com/photo-1575543115067-3594920dc077?w=200&h=200&fit=crop&bg=ffffff']
              },
              specId: 'spec3',
              specName: '5斤装（单果70-90g）',
              quantity: 1,
              price: 45.90,
              sku: 'KIWI-RED-5JIN'
            }
          ],
          totalAmount: 331.80
        };
        
        setOrder(mockOrder);
        setError(null);
      } catch (err) {
        setError('获取订单信息失败');
        // console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrderSummary();
  }, []);

  const handleShippingInfoChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));
  };

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
  };

  // 选择地址
  const handleSelectAddress = (address) => {
    setShippingInfo(address);
    setShowAddressModal(false);
  };

  // 打开地址编辑弹窗
  const handleOpenAddressModal = (address = null) => {
    setEditingAddress(address || {
      name: '',
      phone: '',
      province: '',
      city: '',
      district: '',
      address: '',
      isDefault: false
    });
    setShowAddressModal(true);
  };

  // 关闭地址编辑弹窗
  const handleCloseAddressModal = () => {
    setShowAddressModal(false);
    setEditingAddress(null);
  };

  // 保存地址
  const handleSaveAddress = () => {
    if (!editingAddress.name || !editingAddress.phone || !editingAddress.address) {
      setMessage('请填写完整的地址信息');
      return;
    }

    if (editingAddress.id) {
      // 更新现有地址
      setAddressList(prev => prev.map(addr => 
        addr.id === editingAddress.id ? editingAddress : addr
      ));
    } else {
      // 添加新地址
      const newAddress = {
        ...editingAddress,
        id: 'addr' + Date.now(),
        isDefault: addressList.length === 0
      };
      setAddressList(prev => [...prev, newAddress]);
    }

    // 如果是默认地址，更新其他地址的默认状态
    if (editingAddress.isDefault) {
      setAddressList(prev => prev.map(addr => ({
        ...addr,
        isDefault: addr.id === editingAddress.id
      })));
    }

    handleCloseAddressModal();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!shippingInfo.address || !shippingInfo.phone) {
      setMessage('请填写完整的收货信息');
      return;
    }
    
    try {
      setIsSubmitting(true);
      setMessage(null);
      
      // 模拟创建订单
      // 模拟成功响应
      const mockOrderNumber = 'ORD' + Date.now() + Math.floor(Math.random() * 1000).toString().padStart(3, '0');
      
      setMessage('订单创建成功');
      setTimeout(() => {
        navigate(`/order/${mockOrderNumber}`);
      }, 1500);
    } catch (err) {
      setMessage('订单创建失败，请重试');
      // console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div className="container mx-auto py-8">加载中...</div>;
  }

  if (error || !order) {
    return <div className="container mx-auto py-8 text-red-500">{error || '订单信息不存在'}</div>;
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">结算</h1>
      
      {message && (
        <div className="mb-6 p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 flex items-center space-x-2 animate-fade-in">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>{message}</span>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 左侧信息区 - PC端 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 收货地址 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                <svg className="w-6 h-6 text-[#FF4400] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                收货信息
              </h2>
                <button 
                  type="button"
                  onClick={() => handleOpenAddressModal()}
                  className="text-[#FF4400] hover:text-[#e63c00] font-medium flex items-center"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  管理地址
                </button>
              </div>
            </div>
            
            {/* 地址列表 */}
            <div className="p-6 space-y-3">
              {addressList.map(address => (
                <div 
                  key={address.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all duration-300 hover:shadow-md ${shippingInfo.id === address.id ? 'border-[#FF4400] ring-2 ring-[#FF4400] ring-offset-1' : 'border-gray-200 hover:border-[#FF4400]/30'}`}
                  onClick={() => handleSelectAddress(address)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-800">{address.name}</span>
                      <span className="text-gray-600">{address.phone}</span>
                      {address.isDefault && (
                        <span className="text-xs bg-[#fff5f0] text-[#FF4400] px-2 py-0.5 rounded-full">默认</span>
                      )}
                    </div>
                    <button 
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenAddressModal(address);
                      }}
                      className="text-sm text-gray-500 hover:text-primary-600"
                    >
                      编辑
                    </button>
                  </div>
                  <div className="mt-2 text-gray-700">
                    {address.province}{address.city}{address.district}{address.address}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* 配送方式 */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
              <svg className="w-6 h-6 text-[#FF4400] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              配送方式
            </h2>
            
            <div className="space-y-3">
              {[
                { method: '顺丰速运', price: '0.00', time: '预计次日达' },
                { method: '中通快递', price: '0.00', time: '预计2-3天' },
                { method: '京东物流', price: '0.00', time: '预计次日达' }
              ].map((shipping, index) => (
                <label key={index} className="flex items-center space-x-4 p-4 border rounded-lg cursor-pointer transition-all duration-300 hover:border-primary-300 hover:bg-primary-50">
                  <input 
                    type="radio" 
                    name="shippingMethod" 
                    value={shipping.method}
                    checked={index === 0}
                    className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-800">{shipping.method}</div>
                    <div className="text-sm text-gray-500">{shipping.time}</div>
                  </div>
                  <div className="text-gray-600">¥{shipping.price}</div>
                </label>
              ))}
            </div>
          </div>
          
          {/* 支付方式 */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
              <svg className="w-6 h-6 text-[#FF4400] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              支付方式
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { method: '微信支付', icon: '💚', color: 'bg-green-50 border-green-200 hover:bg-green-100' },
                { method: '支付宝', icon: '🔵', color: 'bg-blue-50 border-blue-200 hover:bg-blue-100' },
                { method: '银行卡', icon: '💳', color: 'bg-purple-50 border-purple-200 hover:bg-purple-100' },
                { method: '货到付款', icon: '📦', color: 'bg-yellow-50 border-yellow-200 hover:bg-yellow-100' }
              ].map(({ method, icon, color }) => (
                <label 
                  key={method} 
                  className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md ${color} ${paymentMethod === method ? 'ring-2 ring-primary-500 ring-offset-2' : 'border-gray-200'}`}
                >
                  <div className="flex items-center space-x-3">
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value={method} 
                      checked={paymentMethod === method}
                      onChange={() => handlePaymentMethodChange(method)}
                      className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                    />
                    <div className="text-3xl">{icon}</div>
                    <span className="text-lg font-medium">{method}</span>
                  </div>
                  {paymentMethod === method && (
                    <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </label>
              ))}
            </div>
          </div>
          
          {/* 商品清单 */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">商品清单</h2>
            
            <div className="space-y-4">
              {order.items.map(item => (
                <div key={item._id} className="flex items-center justify-between py-4 border-b last:border-b-0">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 overflow-hidden bg-gray-100 rounded-lg">
                      <img 
                        src={item.product.images[0]} 
                        alt={item.product.name} 
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-800 line-clamp-1">{item.product.name}</div>
                      <div className="text-sm text-gray-500 mt-1">{item.specName}</div>
                      <div className="mt-2 text-red-500 font-bold">¥{item.price}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-600">{item.quantity} 件</div>
                    <div className="mt-1 font-semibold text-gray-800">¥{(item.quantity * item.price).toFixed(2)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* 右侧订单摘要 - PC端固定 */}
        <div className="lg:col-span-1">
          <div className="bg-gray-900 text-white rounded-xl shadow-lg p-6 sticky top-8">
            <h2 className="text-xl font-bold mb-6">订单摘要</h2>
            
            <div className="space-y-3 mb-8">
              <div className="flex justify-between text-gray-300">
                <span>商品总价</span>
                <span>¥{order.totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>运费</span>
                <span>¥0.00</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>优惠</span>
                <span className="text-green-400">-¥0.00</span>
              </div>
              <div className="border-t border-gray-700 pt-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-lg">实付金额</span>
                  <span className="text-3xl font-bold text-white">¥{order.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-3.5 rounded-xl font-semibold hover:from-primary-600 hover:to-primary-700 transition-all duration-300 transform hover:translate-y-[-2px] hover:shadow-xl disabled:opacity-70 disabled:transform-none disabled:shadow-none"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-2">
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  处理中...
                </div>
              ) : (
                '提交订单'
              )}
            </button>
          </div>
        </div>
      </form>
      
      {/* 地址编辑弹窗 */}
      {showAddressModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-center z-50 lg:items-center lg:justify-end animate-fade-in">
          <div className="bg-white rounded-t-xl lg:rounded-xl shadow-2xl w-full lg:w-2/5 max-h-[90vh] overflow-y-auto animate-slide-in-bottom lg:animate-slide-in-right">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-800">{editingAddress.id ? '编辑地址' : '添加新地址'}</h2>
                <button 
                  type="button"
                  onClick={handleCloseAddressModal}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">收货人</label>
                  <input 
                    type="text" 
                    value={editingAddress.name} 
                    onChange={(e) => setEditingAddress({...editingAddress, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300"
                    placeholder="请输入收货人姓名"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
                  <input 
                    type="tel" 
                    value={editingAddress.phone} 
                    onChange={(e) => setEditingAddress({...editingAddress, phone: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300"
                    placeholder="请输入联系电话"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">省份</label>
                  <select 
                    value={editingAddress.province}
                    onChange={(e) => setEditingAddress({...editingAddress, province: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300"
                  >
                    <option value="">请选择</option>
                    <option value="广东省">广东省</option>
                    <option value="北京市">北京市</option>
                    <option value="上海市">上海市</option>
                    <option value="浙江省">浙江省</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">城市</label>
                  <select 
                    value={editingAddress.city}
                    onChange={(e) => setEditingAddress({...editingAddress, city: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300"
                  >
                    <option value="">请选择</option>
                    <option value="深圳市">深圳市</option>
                    <option value="广州市">广州市</option>
                    <option value="东莞市">东莞市</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">区县</label>
                  <select 
                    value={editingAddress.district}
                    onChange={(e) => setEditingAddress({...editingAddress, district: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300"
                  >
                    <option value="">请选择</option>
                    <option value="南山区">南山区</option>
                    <option value="福田区">福田区</option>
                    <option value="宝安区">宝安区</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">详细地址</label>
                <textarea 
                  value={editingAddress.address}
                  onChange={(e) => setEditingAddress({...editingAddress, address: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300"
                  placeholder="请输入详细地址，如街道、门牌号等"
                ></textarea>
              </div>
              
              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  id="isDefault"
                  checked={editingAddress.isDefault}
                  onChange={(e) => setEditingAddress({...editingAddress, isDefault: e.target.checked})}
                  className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="isDefault" className="ml-2 text-sm text-gray-700">设为默认地址</label>
              </div>
            </div>
            
            <div className="p-6 border-t space-y-3">
              <button 
                type="button"
                onClick={handleSaveAddress}
                className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                {editingAddress.id ? '保存修改' : '添加地址'}
              </button>
              <button 
                type="button"
                onClick={handleCloseAddressModal}
                className="w-full bg-gray-100 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
