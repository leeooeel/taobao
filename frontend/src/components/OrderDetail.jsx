import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const OrderDetail = () => {
  const { orderNumber } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // 售后申请状态管理
  const [showAfterSalesModal, setShowAfterSalesModal] = useState(false);
  const [selectedAfterSalesType, setSelectedAfterSalesType] = useState('坏果补发');
  const [afterSalesReason, setAfterSalesReason] = useState('');
  const [afterSalesImages, setAfterSalesImages] = useState([]);
  const [isSubmittingAfterSales, setIsSubmittingAfterSales] = useState(false);
  const [afterSalesSuccess, setAfterSalesSuccess] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        // 使用mock数据
        const mockOrder = {
          orderNumber: orderNumber || 'ORD202401010001',
          user: 'user1',
          items: [
            {
              product: {
                _id: '1',
                name: '新西兰进口绿心猕猴桃',
                images: ['https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=200&h=200&fit=crop&bg=ffffff']
              },
              specName: '单果约100-120g，24个装',
              quantity: 2,
              price: 128.00
            },
            {
              product: {
                _id: '2',
                name: '陕西徐香绿心猕猴桃',
                images: ['https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=200&h=200&fit=crop&bg=ffffff']
              },
              specName: '5斤装（单果80-100g）',
              quantity: 1,
              price: 29.90
            }
          ],
          totalAmount: 285.90,
          shippingInfo: {
            name: '张三',
            phone: '13800138000',
            address: '北京市朝阳区建国路88号',
            province: '北京市',
            city: '北京市',
            district: '朝阳区'
          },
          paymentMethod: '微信支付',
          paymentStatus: '已支付',
          orderStatus: '已完成',
          trackingNumber: 'SF1234567890',
          deliveryCompany: '顺丰速运',
          createdAt: new Date('2024-01-01T10:00:00'),
          updatedAt: new Date('2024-01-03T15:30:00'),
          // 物流轨迹
          logistics: [
            {
              status: '已签收',
              time: new Date('2024-01-03T15:30:00'),
              description: '已送达，签收人：张三'
            },
            {
              status: '配送中',
              time: new Date('2024-01-03T10:00:00'),
              description: '快递员正在配送中，预计16:00前送达'
            },
            {
              status: '到达配送点',
              time: new Date('2024-01-03T08:00:00'),
              description: '包裹已到达北京市朝阳区配送点'
            },
            {
              status: '运输中',
              time: new Date('2024-01-02T18:00:00'),
              description: '包裹正在运往北京市'
            },
            {
              status: '已发货',
              time: new Date('2024-01-01T15:00:00'),
              description: '商家已发货'
            }
          ]
        };
        
        setOrder(mockOrder);
        setError(null);
      } catch (err) {
        setError('获取订单详情失败');
        // console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderNumber]);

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
      '支付失败': { color: 'bg-red-100 text-red-800', icon: '❌' },
      '退款中': { color: 'bg-yellow-100 text-yellow-800', icon: '⏳' },
      '已退款': { color: 'bg-red-100 text-red-800', icon: '💸' }
    };
    return statusMap[status] || { color: 'bg-gray-100 text-gray-800', icon: '📋' };
  };

  // 复制物流单号
  const copyTrackingNumber = () => {
    if (order.trackingNumber) {
      navigator.clipboard.writeText(order.trackingNumber)
        .then(() => {
          alert('物流单号已复制到剪贴板');
        })
        .catch(err => {
          // console.error('复制失败:', err);
        });
    }
  };

  // 处理售后图片上传
  const handleAfterSalesImageUpload = (e) => {
    const files = Array.from(e.target.files);
    // 限制最多上传3张图片
    const newImages = [...afterSalesImages, ...files].slice(0, 3);
    setAfterSalesImages(newImages);
  };

  // 移除售后图片
  const removeAfterSalesImage = (index) => {
    const newImages = afterSalesImages.filter((_, i) => i !== index);
    setAfterSalesImages(newImages);
  };

  // 提交售后申请
  const handleSubmitAfterSales = async () => {
    if (!afterSalesReason.trim()) {
      alert('请填写售后原因');
      return;
    }

    setIsSubmittingAfterSales(true);
    try {
      // 模拟售后申请提交
      // await orderAPI.submitAfterSales({
      //   orderNumber: order.orderNumber,
      //   type: selectedAfterSalesType,
      //   reason: afterSalesReason,
      //   images: afterSalesImages
      // });
      
      // 模拟提交延迟
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 显示成功状态
      setAfterSalesSuccess(true);
      
      // 3秒后关闭弹窗
      setTimeout(() => {
        setShowAfterSalesModal(false);
        setAfterSalesSuccess(false);
        setSelectedAfterSalesType('坏果补发');
        setAfterSalesReason('');
        setAfterSalesImages([]);
      }, 3000);
    } catch (err) {
      // console.error('提交售后申请失败:', err);
      alert('提交售后申请失败，请重试');
    } finally {
      setIsSubmittingAfterSales(false);
    }
  };

  if (loading) {
    return <div className="container mx-auto py-8">加载中...</div>;
  }

  if (error || !order) {
    return <div className="container mx-auto py-8 text-text-secondary">{error || '订单不存在'}</div>;
  }

  return (
    <div className="container mx-auto py-8 max-w-6xl">
      <h1 className="text-3xl font-semibold mb-8 text-center text-text-primary">订单详情</h1>
      
      {/* 订单状态概览 */}
      <div className="bg-background-color rounded-12 shadow-sm overflow-hidden mb-6">
        <div className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h2 className="text-xl font-semibold text-text-primary mb-2">订单号: {order.orderNumber}</h2>
              <div className="text-sm text-text-secondary">
                {order.createdAt.toLocaleString()}
              </div>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="flex items-center space-x-3">
                <span className={`flex items-center space-x-1 px-4 py-2 rounded-full text-sm font-medium ${getStatusConfig(order.orderStatus).color}`}>
                  <span>{getStatusConfig(order.orderStatus).icon}</span>
                  <span>{order.orderStatus}</span>
                </span>
                <span className={`flex items-center space-x-1 px-4 py-2 rounded-full text-sm font-medium ${getStatusConfig(order.paymentStatus).color}`}>
                  <span>{getStatusConfig(order.paymentStatus).icon}</span>
                  <span>{order.paymentStatus}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 主要信息区 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* 收货信息 */}
        <div className="bg-background-color rounded-12 shadow-sm p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
            <svg className="w-5 h-5 text-secondary-color-green mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            收货信息
          </h3>
          <div className="bg-primary-color/20 p-4 rounded-8">
            <div className="flex items-center space-x-2 mb-2">
              <span className="font-medium text-text-primary">{order.shippingInfo.name}</span>
              <span className="text-text-secondary">{order.shippingInfo.phone}</span>
            </div>
            <div className="text-text-primary">
              {order.shippingInfo.province}{order.shippingInfo.city}{order.shippingInfo.district}{order.shippingInfo.address}
            </div>
          </div>
        </div>
        
        {/* 支付信息 */}
        <div className="bg-background-color rounded-12 shadow-sm p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
            <svg className="w-5 h-5 text-secondary-color-green mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            支付信息
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-text-secondary">支付方式</span>
              <span className="font-medium text-text-primary">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">商品总价</span>
              <span className="text-text-primary">¥{order.totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">运费</span>
              <span className="text-text-primary">¥0.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">优惠</span>
              <span className="text-secondary-color-green">-¥0.00</span>
            </div>
            <div className="border-t border-primary-color pt-3 mt-3">
              <div className="flex justify-between items-baseline">
                <span className="text-lg font-semibold text-text-primary">实付金额</span>
                <span className="text-2xl font-bold text-secondary-color-green">¥{order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 物流信息 */}
      {order.trackingNumber && (
        <div className="bg-background-color rounded-12 shadow-sm overflow-hidden mb-6">
          <div className="p-6 border-b border-primary-color">
            <h3 className="text-lg font-semibold text-text-primary flex items-center">
              <svg className="w-5 h-5 text-secondary-color-green mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              物流信息
            </h3>
          </div>
          
          <div className="p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <div className="font-medium text-text-primary">{order.deliveryCompany || '快递公司'}</div>
                <div className="text-sm text-text-secondary mt-1">
                  运单号: <span className="font-medium cursor-pointer hover:text-secondary-color-green transition-colors" onClick={copyTrackingNumber}>{order.trackingNumber}</span>
                </div>
              </div>
              <button 
                className="px-5 py-2 bg-secondary-color-green text-white rounded-full text-sm hover:bg-secondary-color-green/90 transition-colors"
                onClick={copyTrackingNumber}
              >
                复制运单号
              </button>
            </div>
            
            {/* 物流轨迹地图 */}
            <div className="mb-6">
              <div className="bg-primary-color/20 rounded-12 h-48 flex items-center justify-center">
                <div className="text-text-secondary text-center">
                  <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>物流轨迹地图</div>
                  <div className="text-xs mt-1">实时位置：北京市朝阳区</div>
                  <div className="text-xs mt-1">预计送达时间：今天 16:00</div>
                </div>
              </div>
            </div>
            
            {/* 物流轨迹时间轴 */}
            <div className="relative">
              {/* 时间轴线 */}
              <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-primary-color"></div>
              
              {order.logistics && order.logistics.map((log, index) => (
                <div key={index} className="relative mb-6 pl-12 last:mb-0">
                  {/* 时间轴节点 */}
                  <div className={`absolute left-0 top-0 w-6 h-6 rounded-full flex items-center justify-center ${index === 0 ? 'bg-secondary-color-green shadow-sm' : 'bg-primary-color'}`}>
                    {index === 0 && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  
                  {/* 物流信息 */}
                  <div className={`transition-all duration-300 hover:scale-105 ${index === 0 ? 'font-medium' : ''}`}>
                    <div className="text-text-primary mb-1">{log.status}</div>
                    <div className="text-sm text-text-secondary mb-1">{log.description}</div>
                    <div className="text-xs text-text-secondary">{log.time.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      
      {/* 商品清单 */}
      <div className="bg-background-color rounded-12 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-primary-color">
          <h3 className="text-lg font-semibold text-text-primary">商品清单</h3>
        </div>
        
        <div className="p-6">
          <div className="space-y-4">
            {order.items.map((item, index) => (
              <div key={index} className="flex items-center space-x-4 py-4 border-b border-primary-color last:border-b-0">
                <div className="w-20 h-20 overflow-hidden bg-primary-color/20 rounded-8">
                  <img 
                    src={item.product.images[0]} 
                    alt={item.product.name} 
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-text-primary line-clamp-1">{item.product.name}</div>
                  <div className="text-sm text-text-secondary mt-1">{item.specName}</div>
                  <div className="mt-2 flex items-center space-x-3">
                    <div className="text-secondary-color-green font-bold">¥{item.price.toFixed(2)}</div>
                    <div className="text-text-secondary">× {item.quantity}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-text-primary">¥{(item.quantity * item.price).toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
          
          {/* 合计金额 */}
          <div className="flex justify-end items-center pt-6 mt-6 border-t border-primary-color">
            <div className="text-lg font-medium text-text-primary mr-3">合计：</div>
            <div className="text-2xl font-bold text-secondary-color-green">¥{order.totalAmount.toFixed(2)}</div>
          </div>
          
          {/* 操作按钮 */}
          <div className="flex flex-wrap justify-end gap-3 mt-6">
            <Link 
              to="/orders" 
              className="px-5 py-2.5 border border-primary-color rounded-full text-text-primary font-medium hover:bg-primary-color/20 transition-colors"
            >
              返回订单列表
            </Link>
            
            {/* 一键申请售后按钮 */}
            {(order.orderStatus === '待收货' || order.orderStatus === '已完成') && (
              <button 
                className="px-5 py-2.5 bg-red-500 text-white rounded-full font-medium hover:bg-red-600 transition-colors"
                onClick={() => setShowAfterSalesModal(true)}
              >
                一键申请售后
              </button>
            )}
            
            {order.orderStatus === '待处理' && (
              <button className="px-5 py-2.5 bg-blue-500 text-white rounded-full font-medium hover:bg-blue-600 transition-colors">
                取消订单
              </button>
            )}
            
            {order.orderStatus === '待收货' && (
              <button className="px-5 py-2.5 bg-secondary-color-green text-white rounded-full font-medium hover:bg-secondary-color-green/90 transition-colors">
                确认收货
              </button>
            )}
            
            {order.paymentStatus === '未支付' && (
              <button className="px-5 py-2.5 bg-secondary-color-green text-white rounded-full font-medium hover:bg-secondary-color-green/90 transition-all duration-300 transform hover:translate-y-[-1px] hover:shadow-sm">
                立即支付
              </button>
            )}
          </div>
        </div>
      </div>
      
      {/* 售后申请弹窗 */}
      {showAfterSalesModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-background-color rounded-16 shadow-lg w-full max-w-md">
            {/* 弹窗头部 */}
            <div className="p-6 border-b border-primary-color flex justify-between items-center">
              <h2 className="text-xl font-semibold text-text-primary">
                {afterSalesSuccess ? '申请成功' : '申请售后'}
              </h2>
              {!afterSalesSuccess && (
                <button 
                  onClick={() => setShowAfterSalesModal(false)}
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            
            {/* 弹窗内容 */}
            <div className="p-6">
              {afterSalesSuccess ? (
                /* 申请成功状态 */
                <div className="flex flex-col items-center text-center py-8">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">售后申请已提交</h3>
                  <p className="text-text-secondary mb-4">
                    我们已收到您的售后申请，系统正在自动审核中，预计24小时内完成处理
                  </p>
                  <div className="text-sm text-text-secondary">
                    申请单号：AS{Date.now().toString().slice(-8)}
                  </div>
                </div>
              ) : (
                /* 申请表单 */
                <div className="space-y-4">
                  {/* 售后类型选择 */}
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">售后类型</label>
                    <div className="flex flex-wrap gap-3">
                      {['坏果补发', '退款'].map((type) => (
                        <button
                          key={type}
                          onClick={() => setSelectedAfterSalesType(type)}
                          className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${selectedAfterSalesType === type 
                            ? 'bg-secondary-color-green text-white font-medium' 
                            : 'bg-primary-color/20 text-text-primary hover:bg-primary-color/40'}`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* 售后原因 */}
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">售后原因</label>
                    <textarea
                      value={afterSalesReason}
                      onChange={(e) => setAfterSalesReason(e.target.value)}
                      rows={4}
                      placeholder="请详细描述您的问题..."
                      className="w-full px-4 py-3 border border-primary-color rounded-full focus:outline-none focus:ring-2 focus:ring-secondary-color-green focus:border-transparent"
                    ></textarea>
                  </div>
                  
                  {/* 上传图片 */}
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">上传图片（最多3张）</label>
                    <div className="flex flex-wrap gap-3">
                      {/* 图片上传按钮 */}
                      {afterSalesImages.length < 3 && (
                        <label 
                          htmlFor="after-sales-images"
                          className="w-20 h-20 bg-primary-color/20 rounded-8 flex items-center justify-center cursor-pointer hover:bg-primary-color/40 transition-colors"
                        >
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleAfterSalesImageUpload}
                            className="hidden"
                            id="after-sales-images"
                          />
                          <svg className="w-8 h-8 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </label>
                      )}
                      
                      {/* 已上传图片预览 */}
                      {afterSalesImages.map((image, index) => (
                        <div key={index} className="relative w-20 h-20 rounded-8 overflow-hidden">
                          <img 
                            src={URL.createObjectURL(image)} 
                            alt={`售后图片${index + 1}`} 
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removeAfterSalesImage(index)}
                            className="absolute top-[-8px] right-[-8px] bg-white rounded-full p-1 shadow-sm hover:bg-primary-color/20 transition-colors"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="text-xs text-text-secondary mt-2">
                      请上传清晰的坏果图片，有助于快速审核
                    </div>
                  </div>
                  
                  {/* 提交按钮 */}
                  <div className="pt-4">
                    <button
                      onClick={handleSubmitAfterSales}
                      disabled={isSubmittingAfterSales || !afterSalesReason.trim()}
                      className="w-full py-3 bg-secondary-color-green text-white rounded-full font-semibold hover:bg-secondary-color-green/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmittingAfterSales ? '提交中...' : '提交申请'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDetail;
