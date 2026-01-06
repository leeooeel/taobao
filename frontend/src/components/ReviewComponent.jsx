import React, { useState, useEffect } from 'react';

const ReviewComponent = ({ productId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    content: '',
    username: '匿名用户',
    date: new Date().toISOString().split('T')[0],
    images: [],
    tags: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [imageFiles, setImageFiles] = useState([]);

  // 模拟评价数据 - 包含图文和标签
  const mockReviews = [
    {
      _id: '1',
      username: '猕猴桃爱好者',
      rating: 5,
      content: '非常好吃的猕猴桃，果肉饱满，酸甜可口，以后会经常购买！包装也很精美，适合送礼。',
      date: '2024-01-15',
      helpful: 23,
      images: [
        'https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=300&h=300&fit=crop'
      ],
      tags: ['甜度', '口感', '包装']
    },
    {
      _id: '2',
      username: '健康生活家 - 小绿',
      rating: 4,
      content: '猕猴桃很新鲜，就是物流稍微慢了一点，不过水果本身质量很好。',
      date: '2024-01-10',
      helpful: 15,
      images: [
        'https://images.unsplash.com/photo-1575543115067-3594920dc077?w=300&h=300&fit=crop'
      ],
      tags: ['新鲜度', '物流']
    },
    {
      _id: '3',
      username: '健康生活',
      rating: 5,
      content: '富含维生素C，每天吃两个，皮肤都变好了！',
      date: '2024-01-05',
      helpful: 18,
      images: [],
      tags: ['营养', '口感']
    },
    {
      _id: '4',
      username: '美食家',
      rating: 4,
      content: '口感不错，就是价格稍微有点贵，不过一分钱一分货。',
      date: '2023-12-28',
      helpful: 12,
      images: [
        'https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=300&h=300&fit=crop'
      ],
      tags: ['口感', '性价比']
    },
    {
      _id: '5',
      username: '家庭主妇',
      rating: 5,
      content: '孩子很喜欢吃，包装也很仔细，没有坏果，值得推荐！',
      date: '2023-12-20',
      helpful: 25,
      images: [
        'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1575543115067-3594920dc077?w=300&h=300&fit=crop'
      ],
      tags: ['包装', '新鲜度', '孩子喜欢']
    }
  ];

  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      try {
        // 模拟API调用
        // const response = await reviewAPI.getByProductId(productId);
        // setReviews(response.data);
        setReviews(mockReviews);
      } catch (err) {
        // console.error('获取评价失败:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [productId]);

  // 评价标签选项
  const reviewTags = ['all', '甜度', '口感', '包装', '新鲜度', '营养', '性价比'];

  // 筛选评价
  const filteredReviews = activeFilter === 'all' 
    ? reviews 
    : reviews.filter(review => review.tags.includes(activeFilter));

  const handleRatingChange = (rating) => {
    setNewReview({ ...newReview, rating });
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!newReview.content.trim()) return;

    setIsSubmitting(true);
    try {
      // 模拟API调用
      // await reviewAPI.create({ ...newReview, productId });
      const reviewToAdd = {
        _id: Date.now().toString(),
        ...newReview,
        helpful: 0,
        date: new Date().toISOString().split('T')[0]
      };
      setReviews([reviewToAdd, ...reviews]);
      setNewReview({ 
        rating: 5, 
        content: '', 
        username: '匿名用户', 
        date: new Date().toISOString().split('T')[0],
        images: [],
        tags: []
      });
      setImageFiles([]);
      setShowReviewForm(false);
    } catch (err) {
      // console.error('提交评价失败:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setImageFiles(files);
    // 模拟图片上传，实际应调用API
    const mockUrls = files.map((file, index) => `https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=300&h=300&fit=crop&v=${index}`);
    setNewReview({ ...newReview, images: mockUrls });
  };

  // 计算评分分布
  const calculateRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      distribution[review.rating]++;
    });
    return distribution;
  };

  const ratingDistribution = calculateRatingDistribution();
  const totalReviews = reviews.length;

  return (
    <div className="mt-12 bg-background-color rounded-12 shadow-sm overflow-hidden">
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold text-text-primary">
            达人种草
          </h2>
          <button 
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="px-5 py-2.5 bg-secondary-color-green text-white rounded-full font-semibold hover:bg-secondary-color-green/90 transition-all duration-300 transform hover:translate-y-[-1px] hover:shadow-sm"
          >
            写评价
          </button>
        </div>

        {/* 评价统计 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="text-center">
            <div className="text-5xl font-bold text-secondary-color-green">4.8</div>
            <div className="text-sm text-text-secondary mt-1">综合评分</div>
            <div className="flex justify-center mt-3 text-secondary-color-green">
              {'★'.repeat(5)}
            </div>
          </div>
          
          {/* 评分分布 */}
          <div className="md:col-span-2">
            {Object.entries(ratingDistribution).reverse().map(([rating, count]) => (
              <div key={rating} className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-text-primary">{rating}星</span>
                  <div className="flex text-secondary-color-green">
                    {'★'.repeat(parseInt(rating))}
                  </div>
                </div>
                <div className="flex-1 mx-4">
                  <div className="w-full bg-primary-color rounded-full h-2">
                    <div 
                      className="bg-secondary-color-green h-2 rounded-full" 
                      style={{ width: `${totalReviews > 0 ? (count / totalReviews) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>
                <span className="text-sm text-text-secondary">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 评价筛选标签 */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {reviewTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveFilter(tag)}
                className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${activeFilter === tag 
                  ? 'bg-secondary-color-green text-white font-medium shadow-sm' 
                  : 'bg-primary-color/20 text-text-primary hover:bg-primary-color/40'}`}
              >
                {tag === 'all' ? '全部评价' : tag}
              </button>
            ))}
          </div>
        </div>

        {/* 评价表单 */}
        {showReviewForm && (
          <div className="mb-10 p-6 bg-primary-color/20 rounded-12 animate-fade-in">
            <h3 className="text-xl font-semibold mb-4 text-text-primary">写下你的评价</h3>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">评分</label>
                <div className="flex space-x-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      onClick={() => handleRatingChange(rating)}
                      className={`text-2xl ${newReview.rating >= rating ? 'text-secondary-color-green' : 'text-primary-color'} hover:text-secondary-color-green transition-colors`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">评价内容</label>
                <textarea
                  value={newReview.content}
                  onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                  rows={4}
                  placeholder="请详细描述您的体验..."
                  className="w-full px-4 py-3 border border-primary-color rounded-full focus:outline-none focus:ring-2 focus:ring-secondary-color-green focus:border-transparent"
                ></textarea>
              </div>
              
              {/* 图片上传 */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">上传图片（最多3张）</label>
                <div className="flex gap-3 items-center">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="review-images"
                  />
                  <label 
                    htmlFor="review-images"
                    className="px-4 py-2.5 bg-white border border-primary-color rounded-full cursor-pointer hover:bg-primary-color/20 transition-colors"
                  >
                    选择图片
                  </label>
                  <div className="text-sm text-text-secondary">支持JPG/PNG格式</div>
                </div>
                
                {/* 预览已上传图片 */}
                {imageFiles.length > 0 && (
                  <div className="mt-3 flex gap-3 flex-wrap">
                    {imageFiles.map((file, index) => (
                      <div key={index} className="relative w-20 h-20">
                        <img 
                          src={URL.createObjectURL(file)} 
                          alt={`预览${index + 1}`} 
                          className="w-full h-full object-cover rounded-8"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const newFiles = [...imageFiles];
                            newFiles.splice(index, 1);
                            setImageFiles(newFiles);
                            const newImages = [...newReview.images];
                            newImages.splice(index, 1);
                            setNewReview({ ...newReview, images: newImages });
                          }}
                          className="absolute top-[-8px] right-[-8px] bg-white rounded-full p-1 shadow-sm hover:bg-primary-color/20 transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowReviewForm(false);
                    setImageFiles([]);
                  }}
                  className="px-5 py-2.5 border border-primary-color rounded-full text-text-primary font-medium hover:bg-primary-color/20 transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || !newReview.content.trim()}
                  className="px-5 py-2.5 bg-secondary-color-green text-white rounded-full hover:bg-secondary-color-green/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? '提交中...' : '提交评价'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* 评价列表 */}
        <div className="space-y-8">
          {loading ? (
            <div className="text-center py-10 text-text-secondary">加载中...</div>
          ) : filteredReviews.length === 0 ? (
            <div className="text-center py-10 text-text-secondary">暂无符合条件的评价</div>
          ) : (
            filteredReviews.map((review) => (
              <div key={review._id} className="border-b border-primary-color pb-6 last:border-b-0 animate-fade-in">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-color/20 rounded-full flex items-center justify-center text-secondary-color-green font-medium">
                      {review.username.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-text-primary">{review.username}</div>
                      <div className="text-sm text-text-secondary">{review.date}</div>
                    </div>
                  </div>
                  <div className="flex text-secondary-color-green">
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </div>
                </div>
                
                {/* 评价内容 */}
                <div className="text-text-primary mb-4">{review.content}</div>
                
                {/* 评价图片 */}
                {review.images.length > 0 && (
                  <div className="flex gap-3 mb-4">
                    {review.images.map((image, index) => (
                      <div 
                        key={index} 
                        className="w-24 h-24 rounded-8 overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300"
                      >
                        <img 
                          src={image} 
                          alt={`${review.username}的评价图片${index + 1}`} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
                
                {/* 评价标签 */}
                {review.tags.length > 0 && (
                  <div className="flex gap-2 mb-4 flex-wrap">
                    {review.tags.map((tag, index) => (
                      <span 
                        key={index} 
                        className="px-2.5 py-1 bg-primary-color/20 text-text-secondary text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                
                <div className="flex justify-end">
                  <button className="text-sm text-text-secondary hover:text-secondary-color-green transition-colors flex items-center space-x-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                    <span>有用 ({review.helpful})</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewComponent;