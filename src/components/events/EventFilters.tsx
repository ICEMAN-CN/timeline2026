'use client';

import React, { useEffect, useState } from 'react';
import { Filter, Heart, ChevronDown, X, Search } from 'lucide-react';
import { FilterType, FilterState } from '@/types';
import { useStore } from '@/store/useStore';

const ALL_PROVINCES = [
  '北京', '上海', '广东', '江苏', '浙江', '山东', '四川', '重庆', '天津',
  '湖北', '湖南', '河南', '河北', '山西', '陕西', '江西', '安徽', '福建',
  '云南', '贵州', '广西', '海南', '辽宁', '吉林', '黑龙江', '内蒙古',
  '新疆', '西藏', '青海', '甘肃', '宁夏'
];

const PROVINCE_CITIES: Record<string, string[]> = {
  '广东': ['广州', '深圳', '珠海', '汕头', '佛山', '韶关', '湛江', '肇庆', '江门', '茂名', '惠州', '梅州', '汕尾', '河源', '阳江', '清远', '东莞', '中山', '潮州', '揭阳', '云浮'],
  '江苏': ['南京', '无锡', '徐州', '常州', '苏州', '南通', '连云港', '淮安', '盐城', '扬州', '镇江', '泰州', '宿迁'],
  '浙江': ['杭州', '宁波', '温州', '嘉兴', '湖州', '绍兴', '金华', '衢州', '舟山', '台州', '丽水'],
  '山东': ['济南', '青岛', '淄博', '枣庄', '东营', '烟台', '潍坊', '济宁', '泰安', '威海', '日照', '临沂', '德州', '聊城', '滨州', '菏泽'],
  '四川': ['成都', '自贡', '攀枝花', '泸州', '德阳', '绵阳', '广元', '遂宁', '内江', '乐山', '南充', '眉山', '宜宾', '广安', '达州', '雅安', '巴中', '资阳'],
  // Add more provinces as needed
};

export function EventFilters() {
  const {
    type,
    showFavoritesOnly,
    setFilter,
    search,
    category,
    subCategory,
    province,
    city
  } = useStore();

  const [provinceSearch, setProvinceSearch] = useState('');
  const [showProvinceDropdown, setShowProvinceDropdown] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  const filterTypes: Array<{ value: FilterType; label: string }> = [
    { value: 'all', label: '全部' },
    { value: 'holiday', label: '节假日' },
    { value: 'exam', label: '考试' },
    { value: 'civil-service', label: '公务员' },
    { value: 'custom', label: '自定义' },
  ];

  const civilServiceSubTypes = [
    { value: '', label: '全部公务员' },
    { value: '国考', label: '国考' },
    { value: '省考', label: '省考' },
    { value: '市考', label: '市考' },
  ];

  // Sync URL with filter state
  useEffect(() => {
    const params = new URLSearchParams();

    if (type !== 'all') params.set('type', type);
    if (showFavoritesOnly) params.set('favorites', 'true');
    if (search) params.set('search', search);
    if (category) params.set('category', category);
    if (subCategory) params.set('subCategory', subCategory);
    if (province) params.set('province', province);
    if (city) params.set('city', city);

    const newUrl = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    window.history.replaceState({}, '', newUrl);
  }, [type, showFavoritesOnly, search, category, subCategory, province, city]);

  // Filter provinces based on search
  const filteredProvinces = ALL_PROVINCES.filter((prov) =>
    prov.toLowerCase().includes(provinceSearch.toLowerCase())
  );

  // Get cities for selected province
  const availableCities = province ? PROVINCE_CITIES[province] || [] : [];

  // Build breadcrumb
  const buildBreadcrumb = () => {
    const crumbs = [];
    if (category === '公务员') crumbs.push({ label: '公务员', clear: () => setFilter({ category: undefined, subCategory: undefined, province: undefined, city: undefined }) });
    if (subCategory) crumbs.push({ label: subCategory, clear: () => setFilter({ subCategory: undefined, province: undefined, city: undefined }) });
    if (province) crumbs.push({ label: province, clear: () => setFilter({ province: undefined, city: undefined }) });
    if (city) crumbs.push({ label: city, clear: () => setFilter({ city: undefined }) });
    return crumbs;
  };

  const breadcrumb = buildBreadcrumb();

  return (
    <div className="flex flex-col gap-4">
      {/* Breadcrumb */}
      {breadcrumb.length > 0 && (
        <div className="flex items-center gap-2 text-sm">
          {breadcrumb.map((crumb, index) => (
            <React.Fragment key={index}>
              {index > 0 && <span className="text-gray-400">{' > '}</span>}
              <button
                onClick={crumb.clear}
                className="flex items-center gap-1 px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                {crumb.label}
                <X className="w-3 h-3" />
              </button>
            </React.Fragment>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-500" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">筛选:</span>
        </div>

        {/* Type filters */}
        <div className="filter-tabs">
          {filterTypes.map((filter) => (
            <button
              key={filter.value}
              onClick={() => {
                setFilter({ type: filter.value });
                if (filter.value !== 'civil-service') {
                  setFilter({ category: undefined, subCategory: undefined, province: undefined, city: undefined });
                }
              }}
              className={`px-4 py-2 rounded-filter-tab text-sm font-medium whitespace-nowrap transition-colors ${
                type === filter.value
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Civil service sub-filters */}
        {type === 'civil-service' && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">|</span>

            {/* Sub-category dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProvinceDropdown(false)}
                className="flex items-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors"
              >
                {subCategory || '选择类型'}
                <ChevronDown className="w-4 h-4" />
              </button>

              {showProvinceDropdown && (
                <div className="absolute top-full left-0 mt-1 bg-white dark:bg-card rounded-lg shadow-dropdown border border-gray-200 dark:border-border py-1 min-w-[150px] z-10">
                  {civilServiceSubTypes.map((subType) => (
                    <button
                      key={subType.value}
                      onClick={() => {
                        setFilter({ subCategory: subType.value || undefined, province: undefined, city: undefined });
                        setShowProvinceDropdown(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
                    >
                      {subType.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Province filter (for 省考 and 市考) */}
            {(subCategory === '省考' || subCategory === '市考') && (
              <div className="relative">
                <button
                  onClick={() => {
                    setShowProvinceDropdown(!showProvinceDropdown);
                    setProvinceSearch('');
                  }}
                  className="flex items-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors"
                >
                  {province || '选择省份'}
                  <ChevronDown className="w-4 h-4" />
                </button>

                {showProvinceDropdown && (
                  <div className="absolute top-full left-0 mt-1 bg-white dark:bg-card rounded-lg shadow-dropdown border border-gray-200 dark:border-border py-2 min-w-[250px] max-h-[350px] overflow-hidden z-10">
                    {/* Search input */}
                    <div className="px-2 pb-2 border-b border-gray-200 dark:border-border">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="搜索省份..."
                          value={provinceSearch}
                          onChange={(e) => setProvinceSearch(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    {/* Province list */}
                    <div className="max-h-[250px] overflow-y-auto">
                      {filteredProvinces.length === 0 ? (
                        <div className="px-4 py-8 text-center text-sm text-gray-400">
                          没有找到匹配的省份
                        </div>
                      ) : (
                        filteredProvinces.map((prov) => (
                          <button
                            key={prov}
                            onClick={() => {
                              setFilter({ province: prov, city: undefined });
                              setShowProvinceDropdown(false);
                              setProvinceSearch('');
                            }}
                            className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
                          >
                            {prov}
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* City filter (only for 市考) */}
            {subCategory === '市考' && (
              <div className="relative">
                {!province ? (
                  <button
                    disabled
                    className="flex items-center gap-1 px-3 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg text-sm font-medium text-gray-400 cursor-not-allowed"
                  >
                    先选择省份
                    <ChevronDown className="w-4 h-4" />
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => setShowCityDropdown(!showCityDropdown)}
                      className="flex items-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors"
                    >
                      {city || '选择城市'}
                      <ChevronDown className="w-4 h-4" />
                    </button>

                    {showCityDropdown && (
                      <div className="absolute top-full left-0 mt-1 bg-white dark:bg-card rounded-lg shadow-dropdown border border-gray-200 dark:border-border py-1 min-w-[200px] max-h-[300px] overflow-y-auto z-10">
                        {availableCities.length === 0 ? (
                          <div className="px-4 py-8 text-center text-sm text-gray-400">
                            该省份暂无城市数据
                          </div>
                        ) : (
                          availableCities.map((cityName) => (
                            <button
                              key={cityName}
                              onClick={() => {
                                setFilter({ city: cityName });
                                setShowCityDropdown(false);
                              }}
                              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
                            >
                              {cityName}
                            </button>
                          ))
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* Favorites toggle */}
        <button
          onClick={() => setFilter({ showFavoritesOnly: !showFavoritesOnly })}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            showFavoritesOnly
              ? 'bg-accent text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
          }`}
        >
          <Heart className={`w-4 h-4 ${showFavoritesOnly ? 'fill-white' : ''}`} />
          收藏
        </button>
      </div>
    </div>
  );
}
