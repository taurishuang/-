import React, { useState } from 'react';
import { Settings, User, Calendar, Download, Upload } from 'lucide-react';

interface BabyProfileProps {
  name: string;
  birthDate: string;
  gender?: 'boy' | 'girl';
  useCombo5: boolean;
  onUpdate: (data: { name: string; birthDate: string; gender?: 'boy' | 'girl'; useCombo5: boolean }) => void;
  onExport: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function BabyProfile({ name, birthDate, gender, useCombo5, onUpdate, onExport, onImport }: BabyProfileProps) {
  const [isEditing, setIsEditing] = useState(!name || !birthDate);
  const [tempName, setTempName] = useState(name);
  const [tempDate, setTempDate] = useState(birthDate);
  const [tempGender, setTempGender] = useState<'boy' | 'girl' | undefined>(gender);
  const [tempCombo, setTempCombo] = useState(useCombo5);

  const handleSave = () => {
    onUpdate({ name: tempName, birthDate: tempDate, gender: tempGender, useCombo5: tempCombo });
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 mb-1">
              {name || '宝宝'} {gender === 'boy' ? '👦' : gender === 'girl' ? '👧' : ''}
            </h2>
            <p className="text-slate-500 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              出生日期: {birthDate || '未设置'}
            </p>
            <p className="text-slate-500 mt-2 text-sm">
              接种方案: {useCombo5 ? '包含五联疫苗 (替代部分免费疫苗)' : '常规免费疫苗'}
            </p>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
        <div className="mt-4 pt-4 border-t border-slate-100 flex gap-4">
          <button onClick={onExport} className="text-sm text-primary-600 hover:text-primary-800 flex items-center gap-1 font-medium transition-colors">
            <Download className="w-4 h-4" /> 导出备份
          </button>
          <label className="text-sm text-primary-600 hover:text-primary-800 flex items-center gap-1 font-medium cursor-pointer transition-colors">
            <Upload className="w-4 h-4" /> 导入备份
            <input type="file" accept=".json" className="hidden" onChange={onImport} />
          </label>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
      <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
        <User className="w-5 h-5" />
        宝宝信息设置
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">宝宝昵称</label>
          <input
            type="text"
            value={tempName}
            onChange={(e) => setTempName(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="例如：小宝"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">出生日期</label>
          <input
            type="date"
            value={tempDate}
            onChange={(e) => setTempDate(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">宝宝性别</label>
          <div className="flex gap-4">
            <label className={`flex-1 flex items-center justify-center gap-2 p-3 border rounded-lg cursor-pointer transition-all ${tempGender === 'boy' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}>
              <input type="radio" name="gender" value="boy" checked={tempGender === 'boy'} onChange={() => setTempGender('boy')} className="hidden" />
              <span className="text-xl">👦</span>
              <span className="font-medium">男宝宝</span>
            </label>
            <label className={`flex-1 flex items-center justify-center gap-2 p-3 border rounded-lg cursor-pointer transition-all ${tempGender === 'girl' ? 'border-pink-500 bg-pink-50 text-pink-700' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}>
              <input type="radio" name="gender" value="girl" checked={tempGender === 'girl'} onChange={() => setTempGender('girl')} className="hidden" />
              <span className="text-xl">👧</span>
              <span className="font-medium">女宝宝</span>
            </label>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <input
            type="checkbox"
            id="combo5"
            checked={tempCombo}
            onChange={(e) => setTempCombo(e.target.checked)}
            className="w-5 h-5 text-primary-600 rounded border-slate-300 focus:ring-primary-500"
          />
          <label htmlFor="combo5" className="text-sm text-slate-700">
            <span className="font-medium block">在内地接种五联疫苗 (自费)</span>
            <span className="text-slate-500">勾选后，将自动隐藏被五联替代的免费脊灰和百白破疫苗</span>
          </label>
        </div>

        <button
          onClick={handleSave}
          disabled={!tempName || !tempDate}
          className="w-full mt-4 bg-primary-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          保存信息
        </button>
      </div>
    </div>
  );
}
