import { useMemo } from 'react';
import { VaccineDef } from '../data/vaccines';
import { addMonths, isBefore, isAfter, addDays, differenceInDays } from 'date-fns';
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react';

interface DashboardProps {
  vaccines: VaccineDef[];
  completedIds: string[];
  birthDate: string;
}

export function Dashboard({ vaccines, completedIds, birthDate }: DashboardProps) {
  const stats = useMemo(() => {
    const today = new Date();
    const bDate = birthDate ? new Date(birthDate) : null;

    let total = 0;
    let completed = 0;
    let upcoming: (VaccineDef & { date: Date; daysLeft: number })[] = [];
    let overdue: (VaccineDef & { date: Date; daysOverdue: number })[] = [];

    const categories = {
      hk: { total: 0, completed: 0 },
      mlFree: { total: 0, completed: 0 },
      mlPaid: { total: 0, completed: 0 },
      combo: { total: 0, completed: 0 },
    };

    vaccines.forEach(v => {
      total++;
      const isCompleted = completedIds.includes(v.id);
      if (isCompleted) completed++;

      // Categorize
      if (v.region.includes('HK') || v.region.includes('Both')) {
        categories.hk.total++;
        if (isCompleted) categories.hk.completed++;
      }
      if (v.region.includes('Mainland') || v.region.includes('Both')) {
        if (v.category.includes('Free') || v.category.includes('Gov')) {
          categories.mlFree.total++;
          if (isCompleted) categories.mlFree.completed++;
        }
        if (v.category.includes('Paid')) {
          categories.mlPaid.total++;
          if (isCompleted) categories.mlPaid.completed++;
        }
        if (v.category.includes('Combo')) {
          categories.combo.total++;
          if (isCompleted) categories.combo.completed++;
        }
      }

      // Dates
      if (bDate && !isCompleted) {
        const expectedDate = addMonths(bDate, v.ageInMonths);
        const daysDiff = differenceInDays(expectedDate, today);

        if (daysDiff < 0) {
          overdue.push({ ...v, date: expectedDate, daysOverdue: Math.abs(daysDiff) });
        } else if (daysDiff <= 30) {
          upcoming.push({ ...v, date: expectedDate, daysLeft: daysDiff });
        }
      }
    });

    return { total, completed, categories, upcoming, overdue };
  }, [vaccines, completedIds, birthDate]);

  const ProgressBar = ({ label, completed, total, colorClass }: { label: string, completed: number, total: number, colorClass: string }) => {
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    return (
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="font-medium text-slate-700">{label}</span>
          <span className="text-slate-500">{completed} / {total} ({percentage}%)</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5">
          <div className={`h-2.5 rounded-full ${colorClass}`} style={{ width: `${percentage}%` }}></div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Overall Progress */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-lg font-bold text-slate-900 mb-4">接种进度总览</h2>
        <ProgressBar label="总进度" completed={stats.completed} total={stats.total} colorClass="bg-primary-600" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mt-6">
          <ProgressBar label="香港疫苗" completed={stats.categories.hk.completed} total={stats.categories.hk.total} colorClass="bg-blue-500" />
          <ProgressBar label="内地免费疫苗" completed={stats.categories.mlFree.completed} total={stats.categories.mlFree.total} colorClass="bg-green-500" />
          <ProgressBar label="内地自费疫苗" completed={stats.categories.mlPaid.completed} total={stats.categories.mlPaid.total} colorClass="bg-orange-500" />
          {stats.categories.combo.total > 0 && (
            <ProgressBar label="五联疫苗" completed={stats.categories.combo.completed} total={stats.categories.combo.total} colorClass="bg-purple-500" />
          )}
        </div>
      </div>

      {/* Alerts */}
      {birthDate && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Overdue */}
          <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
            <h3 className="text-red-800 font-bold flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5" />
              已逾期未接种 ({stats.overdue.length})
            </h3>
            {stats.overdue.length > 0 ? (
              <ul className="space-y-3">
                {stats.overdue.slice(0, 5).map(v => (
                  <li key={v.id} className="text-sm bg-white p-3 rounded-lg border border-red-100 shadow-sm">
                    <div className="font-medium text-slate-800">{v.name}</div>
                    <div className="text-red-600 mt-1">逾期 {v.daysOverdue} 天</div>
                  </li>
                ))}
                {stats.overdue.length > 5 && <li className="text-sm text-slate-500 text-center pt-2">还有 {stats.overdue.length - 5} 针...</li>}
              </ul>
            ) : (
              <p className="text-sm text-red-600/70">太棒了，没有逾期的疫苗！</p>
            )}
          </div>

          {/* Upcoming */}
          <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
            <h3 className="text-amber-800 font-bold flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5" />
              即将接种 (30天内) ({stats.upcoming.length})
            </h3>
            {stats.upcoming.length > 0 ? (
              <ul className="space-y-3">
                {stats.upcoming.slice(0, 5).map(v => (
                  <li key={v.id} className="text-sm bg-white p-3 rounded-lg border border-amber-100 shadow-sm">
                    <div className="font-medium text-slate-800">{v.name}</div>
                    <div className="text-amber-600 mt-1">
                      {v.daysLeft === 0 ? '今天' : `还有 ${v.daysLeft} 天`}
                    </div>
                  </li>
                ))}
                {stats.upcoming.length > 5 && <li className="text-sm text-slate-500 text-center pt-2">还有 {stats.upcoming.length - 5} 针...</li>}
              </ul>
            ) : (
              <p className="text-sm text-amber-600/70">最近30天内没有需要接种的疫苗。</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
