import React, { useState } from 'react';
import { Calendar as CalendarIcon, Factory, Trash2, Info, AlertTriangle, Check, X } from 'lucide-react';
import { CustomVaccine } from '../App';

interface CustomVaccineCardProps {
  key?: string | number;
  vaccine: CustomVaccine;
  onDelete: (id: string) => void;
}

export function CustomVaccineCard({ vaccine, onDelete }: CustomVaccineCardProps) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-all flex justify-between items-start">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <h3 className="font-medium text-lg text-slate-900">
            {vaccine.name}
          </h3>
          <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">其他记录</span>
        </div>
        
        <div className="text-sm text-slate-600 space-y-1 mt-3">
          <p className="flex items-center gap-1.5"><CalendarIcon className="w-4 h-4 text-slate-400" /> 接种日期: {vaccine.date}</p>
          {vaccine.manufacturer && (
            <p className="flex items-center gap-1.5"><Factory className="w-4 h-4 text-slate-400" /> 厂家: {vaccine.manufacturer}</p>
          )}
          {vaccine.notes && (
            <div className="bg-slate-50 border border-slate-100 text-slate-700 p-2.5 rounded-md mt-2 text-xs">
              <strong className="block mb-1 flex items-center gap-1 text-slate-500"><Info className="w-3.5 h-3.5" /> 备注</strong>
              {vaccine.notes}
            </div>
          )}
        </div>
      </div>
      
      {isConfirmingDelete ? (
        <div className="flex items-center gap-2 ml-4 bg-red-50 p-2 rounded-lg border border-red-100">
          <span className="text-xs text-red-600 font-medium">确认删除?</span>
          <button onClick={() => onDelete(vaccine.id)} className="p-1.5 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
            <Check className="w-4 h-4" />
          </button>
          <button onClick={() => setIsConfirmingDelete(false)} className="p-1.5 bg-white text-slate-600 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button 
          onClick={() => setIsConfirmingDelete(true)}
          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors ml-4"
          title="删除记录"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
