import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const RecommendationComponent = ({ productId, currentProduct, type = 'similar' }) => {
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 模拟商品数据
  const mockProducts = [
    {
      _id: '1',
      name: '新西兰进口绿心猕猴桃',
      images: ['/images/product/DSC_6988.JPG'],
      price: 128.00,
      rating: 4.8,
      salesCount: 256,
      category: '猕猴桃'
    },
    {
      _id: '2',
      name: '新西兰进口黄金猕猴桃',
      images: ['/images/product/DSC_6988.JPG'],
      price: 158.00,
      rating: 4.9,
      salesCount: 189,
      category: '猕猴桃'
    },
    {
      _id: '3',
      name: '贵州红心猕猴桃',
      images: ['/images/product/DSC_6988.JPG'],
      price: 45.90,
      rating: 4.6,
      salesCount: 156,
      category: '猕猴桃'
    },
    {
      _id: '4',
      name: '陕西徐香绿心猕猴桃',
      images: ['/images/product/DSC_6988.JPG'],
      price: 29.90,
      rating: 4.5,
      salesCount: 212,
      category: '猕猴桃'
    },
    {
      _id: '5',
      name: '四川黄心猕猴桃',
      images: ['/images/product/DSC_6988.JPG'],
      price: 35.90,
      rating: 4.7,
      salesCount: 134,
      category: '猕猴桃'
    },
    {
      _id: '6',
      name: '有机绿心猕猴桃',
      images: ['/images/product/DSC_6988.JPG'],
      price: 59.90,
      rating: 4.8,
      salesCount: 98,
      category: '猕猴桃'
    }
  ];

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      try {
        // 模拟API调用
        // const response = await productAPI.getRecommendations({ productId, type });
        // setRecommendedProducts(response.data);
        
        // 模拟推荐逻辑
        let recommendations;
        if (type === 'similar' && currentProduct) {
          // 相似商品推荐：同类别，不同ID
          recommendations = mockProducts
            .filter(p => p.category === currentProduct.category && p._id !== productId)
            .slice(0, 4);
        } else if (type === 'hot') {
          // 热门商品推荐：销量从高到低
          recommendations = [...mockProducts]
            .sort((a, b) => b.salesCount - a.salesCount)
            .slice(0, 4);
        } else if (type === 'recent') {
          // 最近浏览商品推荐
          recommendations = [...mockProducts]
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 4);
        } else {
          recommendations = mockProducts.slice(0, 4);
        }
        
        setRecommendedProducts(recommendations);
      } catch (err) {
        // console.error('获取推荐商品失败:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [productId, currentProduct, type]);

  const getTitle = () => {
    switch (type) {
      case 'similar': return '相似商品推荐';
      case 'hot': return '热门商品推荐';
      case 'recent': return '为您推荐';
      default: return '推荐商品';
    }
  };

  return (
    <div className="mt-12 animate-fade-in">
      <h2 className="text-2xl font-semibold mb-6 flex items-center text-text-primary">
        <svg className="w-6 h-6 text-secondary-color-green mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        {getTitle()}
      </h2>
      
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="bg-background-color rounded-12 shadow-sm overflow-hidden animate-pulse border border-border-color">
              <div className="h-40 bg-border-color/20 flex items-center justify-center">
                {/* 猕猴桃轮廓骨架 */}
                <svg className="w-24 h-24 text-border-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-3-12l6 6m0-6l-6 6" />
                </svg>
              </div>
              <div className="p-4">
                <div className="h-4 bg-border-color/40 rounded-full mb-3 w-3/4"></div>
                <div className="h-4 bg-border-color/40 rounded-full mb-2 w-1/2"></div>
                <div className="h-4 bg-border-color/40 rounded-full w-1/3"></div>
              </div>
            </div>
          ))}
        </div>
      ) : recommendedProducts.length === 0 ? (
        <div className="text-center py-10 text-text-secondary">暂无推荐商品</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {recommendedProducts.map((product) => (
            <Link
              key={product._id}
              to={`/product/${product._id}`}
              className="group bg-background-color rounded-12 shadow-sm overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-md animate-slide-up border border-border-color"
              style={{ animationDelay: `${recommendedProducts.indexOf(product) * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden bg-border-color/20">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.target.src = '/images/product/DSC_6988.JPG';
                  }}
                />
                <div className="absolute top-3 right-3 bg-secondary-color-green text-white text-xs px-2 py-1 rounded-full">
                  {product.salesCount}人已购
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-medium mb-2 line-clamp-2 h-12 group-hover:text-secondary-color-green transition-colors text-text-primary">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-secondary-color-green">¥{product.price}</div>
                  <div className="flex items-center text-secondary-color-green text-sm">
                    <span className="mr-1">★</span>
                    <span>{product.rating}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecommendationComponent;