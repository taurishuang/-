import React, { useState } from 'react';
import { CheckCircle2, Circle, Info, Calendar as CalendarIcon, Factory, ChevronDown, ChevronUp } from 'lucide-react';
import { VaccineDef } from '../data/vaccines';
import { cn } from '../lib/utils';
import { format, addMonths } from 'date-fns';

export interface CompletedData {
  date: string;
  manufacturer: string;
}

interface VaccineCardProps {
  key?: string | number;
  vaccine: VaccineDef;
  completedData?: CompletedData;
  onUpdate: (id: string, data: CompletedData | null) => void;
  birthDate: Date | null;
}

export function VaccineCard({ vaccine, completedData, onUpdate, birthDate }: VaccineCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  const expectedDate = birthDate ? addMonths(birthDate, vaccine.ageInMonths) : null;
  const isCompleted = !!completedData;

  const [tempDate, setTempDate] = useState(completedData?.date || format(new Date(), 'yyyy-MM-dd'));
  const [tempManufacturer, setTempManufacturer] = useState(completedData?.manufacturer || (vaccine.manufacturers?.[0] || '未知'));

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUpdate(vaccine.id, { date: tempDate, manufacturer: tempManufacturer });
    setIsEditing(false);
  };

  const handleUnmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUpdate(vaccine.id, null);
    setIsEditing(false);
  };

  const toggleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isCompleted) {
      setIsEditing(true);
      setIsExpanded(true);
    } else {
      setIsEditing(!isEditing);
    }
  };

  return (
    <div className={cn(
      "rounded-xl border transition-all overflow-hidden",
      isCompleted ? "bg-emerald-50/50 border-emerald-200" : "bg-white border-slate-200 hover:border-slate-300 shadow-sm"
    )}>
      {/* Header / Summary */}
      <div 
        className="p-4 flex items-center justify-between cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={cn("font-medium text-lg", isCompleted ? "text-emerald-900" : "text-slate-900")}>
              {vaccine.name}
            </h3>
            {isCompleted && <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">已接种</span>}
          </div>
          
          <div className="flex flex-wrap gap-1.5 mb-2">
            {vaccine.costTags?.includes('香港免费') && <span className="text-xs bg-blue-50 text-blue-700 border border-blue-100 px-1.5 py-0.5 rounded flex items-center gap-1">🇭🇰🟢 香港免费</span>}
            {vaccine.costTags?.includes('香港自费') && <span className="text-xs bg-purple-50 text-purple-700 border border-purple-100 px-1.5 py-0.5 rounded flex items-center gap-1">🇭🇰💰 香港自费</span>}
            {vaccine.costTags?.includes('内地免费') && <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 px-1.5 py-0.5 rounded flex items-center gap-1">🇨🇳🟢 内地免费</span>}
            {vaccine.costTags?.includes('内地自费') && <span className="text-xs bg-orange-50 text-orange-700 border border-orange-100 px-1.5 py-0.5 rounded flex items-center gap-1">🇨🇳💰 内地自费</span>}
            {vaccine.category.includes('Combo') && <span className="text-xs bg-slate-100 text-slate-700 border border-slate-200 px-1.5 py-0.5 rounded flex items-center gap-1">💊 联合</span>}
            {vaccine.schoolRequirement === 'HK' && <span className="text-xs bg-primary-50 text-primary-700 border border-primary-100 px-1.5 py-0.5 rounded flex items-center gap-1">🏫 香港入学要求</span>}
            {vaccine.schoolRequirement === 'Mainland' && <span className="text-xs bg-primary-50 text-primary-700 border border-primary-100 px-1.5 py-0.5 rounded flex items-center gap-1">🏫 内地入学要求</span>}
            {vaccine.schoolRequirement === 'Both' && <span className="text-xs bg-primary-50 text-primary-700 border border-primary-100 px-1.5 py-0.5 rounded flex items-center gap-1">🏫 两地入学要求</span>}
          </div>

          {!isCompleted && expectedDate && (
            <p className="text-sm text-slate-500 flex items-center gap-1">
              <CalendarIcon className="w-3.5 h-3.5" />
              预计接种: {format(expectedDate, 'yyyy-MM-dd')}
            </p>
          )}
          {isCompleted && completedData && !isEditing && (
            <div className="text-sm text-emerald-700 flex flex-col gap-0.5 mt-1">
              <span className="flex items-center gap-1"><CalendarIcon className="w-3.5 h-3.5" /> 实际接种: {completedData.date}</span>
              <span className="flex items-center gap-1"><Factory className="w-3.5 h-3.5" /> 厂家: {completedData.manufacturer}</span>
            </div>
          )}
        </div>

        <div className="ml-4 flex items-center gap-3">
          <button 
            onClick={toggleEdit}
            className="p-1 rounded-full hover:bg-slate-100 transition-colors"
          >
            {isCompleted ? (
              <CheckCircle2 className="w-7 h-7 text-emerald-500" />
            ) : (
              <Circle className="w-7 h-7 text-slate-300 hover:text-primary-400" />
            )}
          </button>
          {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {/* Expanded Details & Edit Form */}
      {isExpanded && (
        <div className="px-4 pb-4 pt-1 border-t border-slate-100 bg-slate-50/50">
          {/* Edit Form */}
          {isEditing && (
            <div className="bg-white p-4 rounded-lg border border-primary-100 shadow-sm mb-4 mt-2">
              <h4 className="text-sm font-medium text-slate-800 mb-3">记录接种信息</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">实际接种日期</label>
                  <input 
                    type="date" 
                    value={tempDate}
                    onChange={(e) => setTempDate(e.target.value)}
                    className="w-full text-sm px-3 py-2 border border-slate-200 rounded-md focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">接种厂家/品牌</label>
                  {vaccine.manufacturers && vaccine.manufacturers.length > 0 ? (
                    <select 
                      value={tempManufacturer}
                      onChange={(e) => setTempManufacturer(e.target.value)}
                      className="w-full text-sm px-3 py-2 border border-slate-200 rounded-md focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                    >
                      {vaccine.manufacturers.map(m => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                      <option value="其他">其他</option>
                    </select>
                  ) : (
                    <input 
                      type="text" 
                      value={tempManufacturer}
                      onChange={(e) => setTempManufacturer(e.target.value)}
                      placeholder="输入厂家名称"
                      className="w-full text-sm px-3 py-2 border border-slate-200 rounded-md focus:ring-2 focus:ring-primary-500 outline-none"
                    />
                  )}
                </div>
                <div className="flex gap-2 pt-2">
                  <button 
                    onClick={handleSave}
                    className="flex-1 bg-primary-600 text-white text-sm py-2 rounded-md font-medium hover:bg-primary-700 transition-colors"
                  >
                    保存记录
                  </button>
                  {isCompleted && (
                    <button 
                      onClick={handleUnmark}
                      className="px-4 bg-red-50 text-red-600 text-sm py-2 rounded-md font-medium hover:bg-red-100 transition-colors"
                    >
                      取消接种
                    </button>
                  )}
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsEditing(false); }}
                    className="px-4 bg-slate-100 text-slate-600 text-sm py-2 rounded-md font-medium hover:bg-slate-200 transition-colors"
                  >
                    取消
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Vaccine Info */}
          <div className="space-y-2 text-sm text-slate-600 mt-2">
            {vaccine.notes && (
              <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-md mb-3">
                <strong className="block mb-1 flex items-center gap-1"><Info className="w-4 h-4" /> 接种提示</strong>
                {vaccine.notes}
              </div>
            )}
            {vaccine.purpose && (
              <p><strong className="text-slate-700">预防疾病：</strong>{vaccine.purpose}</p>
            )}
            {vaccine.sideEffects && (
              <p><strong className="text-slate-700">常见反应：</strong>{vaccine.sideEffects}</p>
            )}
            {vaccine.manufacturers && (
              <p><strong className="text-slate-700">常见厂家：</strong>{vaccine.manufacturers.join('、')}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

