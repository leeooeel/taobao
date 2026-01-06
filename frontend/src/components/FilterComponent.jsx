import React, { useState } from 'react';

const FilterComponent = ({ onFilterChange }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState([0, 300]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('default');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // 处理筛选条件变化
  const handleFilterChange = () => {
    onFilterChange({
      searchQuery,
      priceRange,
      minRating,
      sortBy
    });
  };

  // 重置筛选条件
  const handleReset = () => {
    setSearchQuery('');
    setPriceRange([0, 300]);
    setMinRating(0);
    setSortBy('default');
    onFilterChange({
      searchQuery: '',
      priceRange: [0, 300],
      minRating: 0,
      sortBy: 'default'
    });
  };

  // 处理搜索输入变化
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    handleFilterChange();
  };

  return (
    <div className="space-y-4 mb-8 animate-fade-in">
      {/* 筛选和排序工具栏 */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        {/* 桌面端筛选选项 */}
        <div className="hidden md:grid md:grid-cols-4 md:gap-6">
          {/* 价格范围 */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">价格范围</h3>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                placeholder="¥"
                value={priceRange[0]}
                onChange={(e) => {
                  const value = parseInt(e.target.value) || 0;
                  setPriceRange([value, priceRange[1]]);
                  handleFilterChange();
                }}
                className="w-20 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#FF4400]/30 text-sm"
              />
              <span className="text-gray-500">至</span>
              <input
                type="number"
                placeholder="¥"
                value={priceRange[1]}
                onChange={(e) => {
                  const value = parseInt(e.target.value) || 300;
                  setPriceRange([priceRange[0], value]);
                  handleFilterChange();
                }}
                className="w-20 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#FF4400]/30 text-sm"
              />
            </div>
          </div>

          {/* 评分筛选 */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">最低评分</h3>
            <select
              value={minRating}
              onChange={(e) => {
                setMinRating(parseFloat(e.target.value));
                handleFilterChange();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#FF4400]/30 text-sm"
            >
              <option value={0}>全部</option>
              <option value={3}>3.0分以上</option>
              <option value={4}>4.0分以上</option>
              <option value={4.5}>4.5分以上</option>
            </select>
          </div>

          {/* 排序方式 */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">排序方式</h3>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                handleFilterChange();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#FF4400]/30 text-sm"
            >
              <option value="default">默认排序</option>
              <option value="price-asc">价格从低到高</option>
              <option value="price-desc">价格从高到低</option>
              <option value="rating-desc">评分从高到低</option>
              <option value="sales-desc">销量从高到低</option>
            </select>
          </div>

          {/* 重置按钮 */}
          <div className="flex items-end">
            <button
              onClick={handleReset}
              className="w-full px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
            >
              重置筛选
            </button>
          </div>
        </div>

        {/* 移动端筛选按钮 */}
        <div className="md:hidden flex justify-between items-center">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center space-x-1 px-3 py-2 text-sm bg-[#FF4400] text-white rounded hover:bg-[#e63c00] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            <span>筛选</span>
          </button>
          
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              handleFilterChange();
            }}
            className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#FF4400]/30 text-sm"
          >
            <option value="default">默认排序</option>
            <option value="price-asc">价格从低到高</option>
            <option value="price-desc">价格从高到低</option>
            <option value="rating-desc">评分从高到低</option>
          </select>
        </div>

        {/* 移动端筛选面板 */}
        {isFilterOpen && (
          <div className="md:hidden mt-4 p-4 bg-gray-50 rounded-lg space-y-4 animate-slide-down">
            {/* 价格范围 */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">价格范围</h3>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  placeholder="¥"
                  value={priceRange[0]}
                  onChange={(e) => {
                    const value = parseInt(e.target.value) || 0;
                    setPriceRange([value, priceRange[1]]);
                  }}
                  className="w-24 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#FF4400]/30 text-sm"
                />
                <span className="text-gray-500">至</span>
                <input
                  type="number"
                  placeholder="¥"
                  value={priceRange[1]}
                  onChange={(e) => {
                    const value = parseInt(e.target.value) || 300;
                    setPriceRange([priceRange[0], value]);
                  }}
                  className="w-24 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#FF4400]/30 text-sm"
                />
              </div>
            </div>

            {/* 评分筛选 */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">最低评分</h3>
              <select
                value={minRating}
                onChange={(e) => setMinRating(parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#FF4400]/30 text-sm"
              >
                <option value={0}>全部</option>
                <option value={3}>3.0分以上</option>
                <option value={4}>4.0分以上</option>
                <option value={4.5}>4.5分以上</option>
              </select>
            </div>

            {/* 应用筛选按钮 */}
            <div className="flex space-x-2">
              <button
                onClick={() => {
                  handleFilterChange();
                  setIsFilterOpen(false);
                }}
                className="flex-1 px-4 py-2 bg-[#FF4400] text-white rounded hover:bg-[#e63c00] transition-colors"
              >
                应用筛选
              </button>
              <button
                onClick={handleReset}
                className="flex-1 px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              >
                重置
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterComponent;