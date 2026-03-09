/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { BabyProfile } from './components/BabyProfile';
import { VaccineCard, CompletedData } from './components/VaccineCard';
import { Dashboard } from './components/Dashboard';
import { Guide } from './components/Guide';
import { CustomVaccineModal } from './components/CustomVaccineModal';
import { CustomVaccineCard } from './components/CustomVaccineCard';
import { VACCINES, VaccineDef } from './data/vaccines';
import { ShieldCheck, Filter, List, PieChart, BookOpen, Bell, Plus, ChevronDown, ChevronUp, Share2, Check } from 'lucide-react';
import { addMonths, differenceInDays } from 'date-fns';

export interface CustomVaccine {
  id: string;
  name: string;
  date: string;
  manufacturer: string;
  notes?: string;
}

interface AppState {
  name: string;
  birthDate: string;
  gender?: 'boy' | 'girl';
  useCombo5: boolean;
  completedVaccines: Record<string, CompletedData>;
  notificationsEnabled: boolean;
  customVaccines: CustomVaccine[];
}

const DEFAULT_STATE: AppState = {
  name: '',
  birthDate: '',
  gender: undefined,
  useCombo5: false,
  completedVaccines: {},
  notificationsEnabled: false,
  customVaccines: [],
};

type FilterType = 'All' | 'HK' | 'MainlandFree' | 'MainlandPaid';
type TabType = 'Timeline' | 'Dashboard' | 'Guide';

const AgeGroup = ({ age, vaccines, completedVaccines, birthDateObj, onUpdate }: any) => {
  const allCompleted = vaccines.every((v: any) => completedVaccines[v.id]);
  const [isCollapsed, setIsCollapsed] = useState(allCompleted);

  // Auto-expand if a vaccine is uncompleted (e.g. user unchecks it)
  useEffect(() => {
    if (!allCompleted) {
      setIsCollapsed(false);
    }
  }, [allCompleted]);

  return (
    <div className="relative">
      <div className="absolute left-4 top-8 bottom-[-2rem] w-0.5 bg-slate-200 z-0" />
      
      <div 
        className="relative z-10 flex items-center justify-between mb-4 cursor-pointer group"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <div className="flex items-center gap-4">
          <div className={`w-8 h-8 rounded-full border-4 border-white flex items-center justify-center shadow-sm transition-colors ${allCompleted ? 'bg-emerald-100' : 'bg-primary-100'}`}>
            <div className={`w-2.5 h-2.5 rounded-full ${allCompleted ? 'bg-emerald-500' : 'bg-primary-600'}`} />
          </div>
          <h2 className="text-xl font-bold text-slate-800 group-hover:text-primary-600 transition-colors">
            {age === '0' ? '出生时' : Number(age) < 12 ? `${age}个月` : Number(age) % 12 === 0 ? `${Number(age) / 12}岁` : `${Math.floor(Number(age) / 12)}岁${Number(age) % 12}个月`}
          </h2>
          {allCompleted && <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">已完成</span>}
        </div>
        <div className="p-1 rounded-full hover:bg-slate-100 transition-colors">
          {isCollapsed ? <ChevronDown className="w-5 h-5 text-slate-400" /> : <ChevronUp className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {!isCollapsed && (
        <div className="pl-12 space-y-3 pb-4">
          {vaccines.map((vaccine: any) => (
            <VaccineCard
              key={vaccine.id}
              vaccine={vaccine}
              completedData={completedVaccines[vaccine.id]}
              onUpdate={onUpdate}
              birthDate={birthDateObj}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('baby-vax-state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Migration: if completedVaccines is an array of strings, convert to Record
        if (Array.isArray(parsed.completedVaccines)) {
          const migrated: Record<string, CompletedData> = {};
          const todayStr = new Date().toISOString().split('T')[0];
          parsed.completedVaccines.forEach((id: string) => {
            migrated[id] = { date: todayStr, manufacturer: '未知' };
          });
          parsed.completedVaccines = migrated;
        }
        return { ...DEFAULT_STATE, ...parsed };
      } catch (e) {
        console.error("Failed to parse state", e);
      }
    }
    return DEFAULT_STATE;
  });

  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [activeTab, setActiveTab] = useState<TabType>('Timeline');
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [showCopied, setShowCopied] = useState(false);

  useEffect(() => {
    localStorage.setItem('baby-vax-state', JSON.stringify(state));
  }, [state]);

  // Request Notification Permission
  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      alert('您的浏览器不支持通知功能');
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      setState(prev => ({ ...prev, notificationsEnabled: true }));
      checkAndSendNotifications();
    } else {
      setState(prev => ({ ...prev, notificationsEnabled: false }));
    }
  };

  // Check and send notifications for upcoming vaccines
  const checkAndSendNotifications = () => {
    if (!state.birthDate || !state.notificationsEnabled || Notification.permission !== 'granted') return;

    const bDate = new Date(state.birthDate);
    const today = new Date();
    
    // Check if we already notified today to avoid spam
    const lastNotified = localStorage.getItem('last-notified-date');
    const todayStr = today.toISOString().split('T')[0];
    if (lastNotified === todayStr) return;

    let upcomingCount = 0;
    VACCINES.forEach(v => {
      if (state.completedVaccines[v.id]) return;
      
      const expectedDate = addMonths(bDate, v.ageInMonths);
      const daysDiff = differenceInDays(expectedDate, today);

      // Notify if within 7 days
      if (daysDiff >= 0 && daysDiff <= 7) {
        upcomingCount++;
      }
    });

    if (upcomingCount > 0) {
      new Notification('宝宝疫苗管家提醒', {
        body: `您有 ${upcomingCount} 针疫苗将在7天内需要接种，请及时查看。`,
        icon: '/vite.svg'
      });
      localStorage.setItem('last-notified-date', todayStr);
    }
  };

  useEffect(() => {
    checkAndSendNotifications();
  }, [state.birthDate, state.completedVaccines, state.notificationsEnabled]);

  const handleProfileUpdate = (data: { name: string; birthDate: string; gender?: 'boy' | 'girl'; useCombo5: boolean }) => {
    setState(prev => ({ ...prev, ...data }));
  };

  const handleUpdateVaccine = (id: string, data: CompletedData | null) => {
    setState(prev => {
      const newCompleted = { ...prev.completedVaccines };
      if (data === null) {
        delete newCompleted[id];
      } else {
        newCompleted[id] = data;
      }
      return { ...prev, completedVaccines: newCompleted };
    });
  };

  const handleAddCustomVaccine = (vaccine: Omit<CustomVaccine, 'id'>) => {
    const newVaccine: CustomVaccine = {
      ...vaccine,
      id: `custom_${Date.now()}`
    };
    setState(prev => ({
      ...prev,
      customVaccines: [...prev.customVaccines, newVaccine]
    }));
  };

  const handleDeleteCustomVaccine = (id: string) => {
    setState(prev => ({
      ...prev,
      customVaccines: prev.customVaccines.filter(v => v.id !== id)
    }));
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `baby-vax-backup-${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const parsed = JSON.parse(content);
        if (parsed && typeof parsed === 'object') {
          setState(prev => ({ ...DEFAULT_STATE, ...parsed }));
          alert('数据导入成功！');
        }
      } catch (err) {
        alert('导入失败，文件格式不正确。');
      }
    };
    reader.readAsText(file);
    // Reset input
    event.target.value = '';
  };

  const filteredVaccines = useMemo(() => {
    let list = VACCINES;

    if (state.useCombo5) {
      const replacedIds = new Set<string>();
      VACCINES.filter(v => v.category.includes('Combo')).forEach(combo => {
        combo.replaces?.forEach(id => replacedIds.add(id));
      });
      list = list.filter(v => !replacedIds.has(v.id));
    } else {
      list = list.filter(v => !v.category.includes('Combo'));
    }

    if (activeFilter === 'HK') {
      list = list.filter(v => v.region.includes('HK') || v.region.includes('Both'));
    } else if (activeFilter === 'MainlandFree') {
      list = list.filter(v => (v.region.includes('Mainland') && v.category.includes('Free')) || v.region.includes('Both'));
    } else if (activeFilter === 'MainlandPaid') {
      list = list.filter(v => v.region.includes('Mainland') && (v.category.includes('Paid') || v.category.includes('Combo')));
    }

    const grouped = list.reduce((acc, v) => {
      if (!acc[v.ageInMonths]) acc[v.ageInMonths] = [];
      acc[v.ageInMonths].push(v);
      return acc;
    }, {} as Record<number, VaccineDef[]>);

    return grouped;
  }, [state.useCombo5, activeFilter]);

  const formatAge = (months: number) => {
    if (months === 0) return '出生时';
    if (months < 12) return `${months}个月`;
    if (months % 12 === 0) return `${months / 12}岁`;
    return `${Math.floor(months / 12)}岁${months % 12}个月`;
  };

  // Share App
  const handleShare = async () => {
    const shareData = {
      title: '🇭🇰香港宝宝疫苗管家',
      text: '🇭🇰香港宝宝疫苗接种追踪记录 | 制作人桃瑞丝',
      url: window.location.href
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        setShowCopied(true);
        setTimeout(() => setShowCopied(false), 2000);
      }
    } catch (err) {
      console.error('分享失败:', err);
    }
  };

  const birthDateObj = state.birthDate ? new Date(state.birthDate) : null;

  return (
    <div className="min-h-screen text-slate-900 font-sans pb-24 bg-slate-50">
      {/* Header */}
      <header className="bg-primary-600 text-white pt-12 pb-6 px-6 shadow-md sticky top-0 z-20">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-primary-200" />
            <div>
              <h1 className="text-2xl font-bold tracking-tight">🇭🇰香港宝宝疫苗管家</h1>
              <p className="text-xs text-primary-200 mt-1 opacity-90">🇭🇰香港宝宝疫苗接种追踪记录 | 制作人桃瑞丝 | 微信号：hhrxzy</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={handleShare}
              className="p-2 rounded-full bg-primary-700/50 text-primary-200 hover:bg-primary-500 transition-colors"
              title="分享应用"
            >
              {showCopied ? <Check className="w-5 h-5 text-emerald-400" /> : <Share2 className="w-5 h-5" />}
            </button>
            <button 
              onClick={requestNotificationPermission}
              className={`p-2 rounded-full transition-colors ${state.notificationsEnabled ? 'bg-primary-500 text-white' : 'bg-primary-700/50 text-primary-200 hover:bg-primary-500'}`}
              title="开启接种提醒"
            >
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        {activeTab === 'Timeline' && (
          <>
            <BabyProfile
              name={state.name}
              birthDate={state.birthDate}
              gender={state.gender}
              useCombo5={state.useCombo5}
              onUpdate={handleProfileUpdate}
              onExport={handleExport}
              onImport={handleImport}
            />

            {state.name && state.birthDate && (
              <>
                {/* Filters */}
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                    <Filter className="w-4 h-4" />
                    筛选显示:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(['All', 'HK', 'MainlandFree', 'MainlandPaid'] as FilterType[]).map(f => (
                      <button
                        key={f}
                        onClick={() => setActiveFilter(f)}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                          activeFilter === f
                            ? 'bg-primary-600 text-white shadow-sm'
                            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {f === 'All' && '全部'}
                        {f === 'HK' && '仅香港'}
                        {f === 'MainlandFree' && '内地免费'}
                        {f === 'MainlandPaid' && '内地自费'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Timeline */}
                <div className="space-y-8">
                  {(Object.entries(filteredVaccines) as [string, VaccineDef[]][])
                    .sort(([a], [b]) => Number(a) - Number(b))
                    .map(([age, vaccines]) => (
                      <AgeGroup
                        key={age}
                        age={age}
                        vaccines={vaccines}
                        completedVaccines={state.completedVaccines}
                        birthDateObj={birthDateObj}
                        onUpdate={handleUpdateVaccine}
                      />
                    ))}
                </div>

                {/* Custom Vaccines */}
                {state.customVaccines.length > 0 && (
                  <div className="mt-12 relative">
                    <div className="relative z-10 flex items-center gap-4 mb-4">
                      <div className="w-8 h-8 rounded-full bg-slate-100 border-4 border-white flex items-center justify-center shadow-sm">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                      </div>
                      <h2 className="text-xl font-bold text-slate-800">
                        其他接种记录
                      </h2>
                    </div>
                    <div className="pl-12 space-y-3">
                      {state.customVaccines.map(vaccine => (
                        <CustomVaccineCard
                          key={vaccine.id}
                          vaccine={vaccine}
                          onDelete={handleDeleteCustomVaccine}
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-8 pl-12">
                  <button
                    onClick={() => setIsCustomModalOpen(true)}
                    className="flex items-center gap-2 text-primary-600 hover:text-primary-800 font-medium bg-primary-50 hover:bg-primary-100 px-4 py-2 rounded-lg transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                    添加其他疫苗记录
                  </button>
                </div>
              </>
            )}
            {(!state.name || !state.birthDate) && (
              <div className="text-center py-12 text-slate-500">
                请先在上方设置宝宝信息，生成专属疫苗时间表。
              </div>
            )}
          </>
        )}

        {activeTab === 'Dashboard' && (
          <Dashboard 
            vaccines={VACCINES} 
            completedIds={Object.keys(state.completedVaccines)} 
            birthDate={state.birthDate} 
          />
        )}

        {activeTab === 'Guide' && (
          <Guide />
        )}
      </main>

      {/* Custom Vaccine Modal */}
      <CustomVaccineModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        onSave={handleAddCustomVaccine}
      />

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-30">
        <div className="max-w-2xl mx-auto flex justify-around p-2">
          <button 
            onClick={() => setActiveTab('Timeline')}
            className={`flex flex-col items-center p-2 rounded-xl min-w-[4rem] transition-colors ${activeTab === 'Timeline' ? 'text-primary-600 bg-primary-50' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <List className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">时间表</span>
          </button>
          <button 
            onClick={() => setActiveTab('Dashboard')}
            className={`flex flex-col items-center p-2 rounded-xl min-w-[4rem] transition-colors ${activeTab === 'Dashboard' ? 'text-primary-600 bg-primary-50' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <PieChart className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">进度图</span>
          </button>
          <button 
            onClick={() => setActiveTab('Guide')}
            className={`flex flex-col items-center p-2 rounded-xl min-w-[4rem] transition-colors ${activeTab === 'Guide' ? 'text-primary-600 bg-primary-50' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <BookOpen className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">指南</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
