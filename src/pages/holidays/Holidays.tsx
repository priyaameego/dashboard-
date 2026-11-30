import React from 'react';
import { Calendar, PartyPopper } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Holidays: React.FC = () => {
  const { holidays } = useApp();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Holidays Calendar 2026
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 font-normal">
          Official statutory public holidays and company recognized observance dates.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {holidays.map((h) => (
          <div key={h.id} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col justify-between hover:shadow-md transition">
            <div className="flex items-start justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                {h.type} Holiday
              </span>
              <Calendar className="w-4 h-4 text-slate-400" />
            </div>

            <div className="my-3">
              <h3 className="font-bold text-base text-slate-900">{h.name}</h3>
              <p className="text-xs text-slate-500 font-medium mt-1">{h.date} · {h.day}</p>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-emerald-600 font-medium">
              <PartyPopper className="w-3.5 h-3.5" />
              <span>Full Paid Day Off</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
