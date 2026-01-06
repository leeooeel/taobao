import React from 'react';

const InfluencerSection = () => {
  // 模拟达人推荐数据
  const influencerPosts = [
    {
      _id: '1',
      influencerName: '美食博主 - 水果控',
      influencerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
      title: '今年最值得期待的猕猴桃品种',
      content: '试吃了10款猕猴桃，这款新西兰绿心猕猴桃口感最佳，甜度适中，果肉细腻！',
      image: 'https://images.unsplash.com/photo-1596440250139-1f98a085636d?w=400&h=300&fit=crop',
      likes: 1234,
      comments: 234,
      productId: '1'
    },
    {
      _id: '2',
      influencerName: '健康生活家 - 小绿',
      influencerAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=faces',
      title: '每天一颗猕猴桃，补充维生素C',
      content: '这款有机绿心猕猴桃无农药残留，营养丰富，是我每日必吃的健康水果！',
      image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=400&h=300&fit=crop',
      likes: 892,
      comments: 156,
      productId: '5'
    },
    {
      _id: '3',
      influencerName: '水果品鉴师 - 老周',
      influencerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces',
      title: '红心猕猴桃中的佼佼者',
      content: '贵州修文红心猕猴桃，果肉鲜红，甜度高达18度，是我今年尝过最好的红心猕猴桃！',
      image: 'https://images.unsplash.com/photo-1575543115067-3594920dc077?w=400&h=300&fit=crop',
      likes: 1567,
      comments: 321,
      productId: '3'
    }
  ];

  return (
    <div className="mt-16 mb-12 bg-background-color rounded-12 shadow-sm overflow-hidden">
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold text-text-primary">
            达人种草
          </h2>
          <button className="text-secondary-color-green hover:underline font-medium">
            查看更多
          </button>
        </div>

        {/* 达人推荐卡片列表 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {influencerPosts.map((post) => (
            <div 
              key={post._id} 
              className="bg-white rounded-12 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-sm hover:-translate-y-1"
            >
              {/* 帖子图片 */}
              <div className="h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              
              {/* 帖子内容 */}
              <div className="p-5 space-y-3">
                {/* 达人信息 */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden">
                    <img 
                      src={post.influencerAvatar} 
                      alt={post.influencerName} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-text-primary">{post.influencerName}</div>
                    <div className="text-xs text-text-secondary">2小时前</div>
                  </div>
                </div>
                
                {/* 帖子标题和内容 */}
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">{post.title}</h3>
                  <p className="text-text-secondary text-sm line-clamp-2">{post.content}</p>
                </div>
                
                {/* 互动数据 */}
                <div className="flex items-center gap-4 text-sm text-text-secondary">
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span>{post.comments}</span>
                  </div>
                </div>
                
                {/* 立即尝鲜按钮 */}
                <div className="pt-3">
                  <button className="w-full bg-secondary-color-green text-white py-2.5 rounded-full text-sm font-semibold hover:bg-secondary-color-green/90 transition-all duration-300 transform hover:translate-y-[-1px]">
                    立即尝鲜
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfluencerSection;