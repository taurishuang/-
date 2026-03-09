import { useState } from 'react';
import { VACCINES, VaccineDef, Region, Category } from '../data/vaccines';
import { Search, Info, ShieldAlert } from 'lucide-react';

export function Guide() {
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState<Region | 'All'>('All');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'All'>('All');

  const filteredVaccines = VACCINES.filter(v => {
    const matchSearch = v.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        (v.purpose && v.purpose.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchRegion = regionFilter === 'All' || v.region.includes(regionFilter) || v.region.includes('Both');
    const matchCategory = categoryFilter === 'All' || v.category.includes(categoryFilter);
    return matchSearch && matchRegion && matchCategory;
  });

  // Deduplicate vaccines by base name
  const uniqueVaccines = filteredVaccines.reduce((acc, v) => {
    const baseName = v.name.replace(/ 第\d+剂$/, '').replace(/ 加强剂$/, '');
    if (!acc.some(item => item.name.replace(/ 第\d+剂$/, '').replace(/ 加强剂$/, '') === baseName)) {
      acc.push({ ...v, name: baseName });
    }
    return acc;
  }, [] as VaccineDef[]);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Info className="w-6 h-6 text-primary-600" />
          疫苗接种指南
        </h2>
        
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="搜索疫苗名称或预防疾病..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">地区</label>
              <select 
                value={regionFilter} 
                onChange={(e) => setRegionFilter(e.target.value as Region | 'All')}
                className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2"
              >
                <option value="All">全部地区</option>
                <option value="HK">香港</option>
                <option value="Mainland">内地</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">类别</label>
              <select 
                value={categoryFilter} 
                onChange={(e) => setCategoryFilter(e.target.value as Category | 'All')}
                className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2"
              >
                <option value="All">全部类别</option>
                <option value="Free">免费 (一类)</option>
                <option value="Paid">自费 (二类)</option>
                <option value="Combo">联合疫苗 (如五联)</option>
                <option value="Gov">香港政府资助</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {uniqueVaccines.map(v => (
          <div key={v.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-bold text-slate-800">{v.name}</h3>
              <span className="text-sm font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded">
                首剂: {v.ageInMonths === 0 ? '出生时' : `${v.ageInMonths}个月`}
              </span>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {v.region.includes('HK') && <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-0.5 rounded">香港</span>}
              {v.region.includes('Mainland') && <span className="text-xs font-medium bg-red-100 text-red-800 px-2 py-0.5 rounded">内地</span>}
              {v.region.includes('Both') && <span className="text-xs font-medium bg-gray-100 text-gray-800 px-2 py-0.5 rounded">两地通用</span>}
              {v.category.includes('Free') && <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-0.5 rounded">免费</span>}
              {v.category.includes('Paid') && <span className="text-xs font-medium bg-orange-100 text-orange-800 px-2 py-0.5 rounded">自费</span>}
              {v.category.includes('Combo') && <span className="text-xs font-medium bg-purple-100 text-purple-800 px-2 py-0.5 rounded">联合疫苗</span>}
              {v.category.includes('Gov') && <span className="text-xs font-medium bg-cyan-100 text-cyan-800 px-2 py-0.5 rounded">政府资助</span>}
            </div>

            <div className="space-y-3 text-sm">
              {v.purpose && (
                <div>
                  <strong className="text-slate-700 block mb-1">预防疾病：</strong>
                  <p className="text-slate-600">{v.purpose}</p>
                </div>
              )}
              {v.dosesInfo && (
                <div>
                  <strong className="text-slate-700 block mb-1">接种剂次与间隔：</strong>
                  <p className="text-slate-600">{v.dosesInfo}</p>
                </div>
              )}
              {v.sideEffects && (
                <div>
                  <strong className="text-slate-700 flex items-center gap-1 mb-1">
                    <ShieldAlert className="w-4 h-4 text-amber-500" />
                    常见不良反应：
                  </strong>
                  <p className="text-slate-600">{v.sideEffects}</p>
                </div>
              )}
              {v.replaces && v.replaces.length > 0 && (
                <div className="bg-purple-50 p-3 rounded-lg border border-purple-100 mt-2">
                  <strong className="text-purple-800 block mb-1">联合疫苗说明：</strong>
                  <p className="text-purple-700 text-xs">
                    接种此疫苗可替代以下单苗：{v.replaces.map(id => VACCINES.find(vac => vac.id === id)?.name).join('、')}。
                    减少宝宝挨针次数，但通常为自费项目。
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
        {uniqueVaccines.length === 0 && (
          <div className="text-center py-10 text-slate-500">
            没有找到符合条件的疫苗
          </div>
        )}
      </div>
    </div>
  );
}
