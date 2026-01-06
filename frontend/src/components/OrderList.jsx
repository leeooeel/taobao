import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../services/api';

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        // 使用mock数据
        const mockOrders = [
          {
            _id: 'order1',
            orderNumber: 'ORD202401010001',
            items: [
              {
                product: {
                  name: '新西兰进口绿心猕猴桃'
                },
                quantity: 2,
                price: 128.00
              }
            ],
            totalAmount: 256.00,
            paymentMethod: '微信支付',
            paymentStatus: '已支付',
            orderStatus: '待处理',
            createdAt: new Date('2024-01-01T10:00:00')
          },
          {
            _id: 'order2',
            orderNumber: 'ORD202312250001',
            items: [
              {
                product: {
                  name: '新西兰进口黄金猕猴桃'
                },
                quantity: 1,
                price: 158.00
              }
            ],
            totalAmount: 158.00,
            paymentMethod: '支付宝',
            paymentStatus: '已支付',
            orderStatus: '已完成',
            createdAt: new Date('2023-12-25T15:30:00')
          }
        ];
        
        setOrders(mockOrders);
        setError(null);
      } catch (err) {
        setError('获取订单列表失败');
        // console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusConfig = (status) => {
    const statusMap = {
      '待付款': { color: 'bg-orange-100 text-orange-800', icon: '⏱️' },
      '待发货': { color: 'bg-blue-100 text-blue-800', icon: '📦' },
      '待收货': { color: 'bg-green-100 text-green-800', icon: '🚚' },
      '已完成': { color: 'bg-green-100 text-green-800', icon: '✅' },
      '已取消': { color: 'bg-red-100 text-red-800', icon: '❌' },
      '待处理': { color: 'bg-blue-100 text-blue-800', icon: '⏳' },
      '已发货': { color: 'bg-green-100 text-green-800', icon: '🚀' },
      '运输中': { color: 'bg-yellow-100 text-yellow-800', icon: '🚛' },
      '未支付': { color: 'bg-orange-100 text-orange-800', icon: '💳' },
      '已支付': { color: 'bg-green-100 text-green-800', icon: '💰' },
      '支付失败': { color: 'bg-red-100 text-red-800', icon: '❌' }
    };
    return statusMap[status] || { color: 'bg-gray-100 text-gray-800', icon: '📋' };
  };

  if (loading) {
    return <div className="container mx-auto py-8">加载中...</div>;
  }

  if (error) {
    return <div className="container mx-auto py-8 text-red-500">{error}</div>;
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">我的订单</h1>
      
      {orders.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-48 h-48 bg-primary-50 rounded-full flex items-center justify-center">
              <svg className="w-24 h-24 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">您还没有订单</h2>
          <p className="text-gray-600 mb-6">快去选购新鲜的猕猴桃吧！</p>
          <Link to="/" className="inline-block bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-primary-600 hover:to-primary-700 transition-all duration-300 transform hover:translate-y-[-2px] hover:shadow-xl">
            去选购
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map(order => {
            const statusConfig = getStatusConfig(order.orderStatus);
            return (
              <div key={order._id} className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg">
                {/* 订单头部 */}
                <div className="p-6 bg-gray-50 border-b">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div>
                      <Link to={`/order/${order.orderNumber}`} className="text-lg font-semibold text-gray-800 hover:text-primary-600 transition-colors">
                        订单号: {order.orderNumber}
                      </Link>
                      <div className="text-sm text-gray-500 mt-1">
                        {order.createdAt.toLocaleString()}
                      </div>
                    </div>
                    <div className="mt-3 md:mt-0 flex items-center space-x-3">
                      <span className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${statusConfig.color}`}>
                        <span>{statusConfig.icon}</span>
                        <span>{order.orderStatus}</span>
                      </span>
                      <span className="text-sm text-gray-500">
                        共{order.items.length}件商品
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* 商品列表 */}
                <div className="p-6">
                  <div className="space-y-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center space-x-4 py-3 border-b last:border-b-0">
                        <div className="w-16 h-16 overflow-hidden bg-gray-100 rounded-lg">
                          <img 
                            src="https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=200&h=200&fit=crop&bg=ffffff" 
                            alt={item.product.name} 
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-800 line-clamp-1">{item.product.name}</div>
                          <div className="text-sm text-gray-500 mt-1">
                            {item.quantity} × ¥{item.price.toFixed(2)}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-gray-800">¥{(item.quantity * item.price).toFixed(2)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* 订单金额 */}
                  <div className="flex justify-end items-center pt-6 mt-6 border-t">
                    <div className="text-lg font-medium text-gray-700 mr-3">合计：</div>
                    <div className="text-2xl font-bold text-red-500">¥{order.totalAmount.toFixed(2)}</div>
                  </div>
                </div>
                
                {/* 操作按钮 */}
                <div className="p-6 border-t bg-gray-50">
                  <div className="flex flex-wrap justify-end gap-3">
                    <Link 
                      to={`/order/${order.orderNumber}`} 
                      className="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                    >
                      查看详情
                    </Link>
                    {order.orderStatus === '待处理' && (
                      <button className="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                        取消订单
                      </button>
                    )}
                    {order.orderStatus === '待收货' && (
                      <button className="px-5 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors">
                        确认收货
                      </button>
                    )}
                    {order.paymentStatus === '未支付' && (
                      <button className="px-5 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-medium hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105">
                        立即支付
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrderList;
