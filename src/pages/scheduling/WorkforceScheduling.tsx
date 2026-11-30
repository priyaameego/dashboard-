import React from 'react';
import { CalendarDays, Clock, Users, Shield } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const WorkforceScheduling: React.FC = () => {
  const { shifts, employees } = useApp();

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Workforce Scheduling
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 font-normal">
          Assign weekly roster shifts, manage operational coverage, and monitor department schedules.
        </p>
      </div>

      {/* Roster overview */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">Shift Roster — Week of Nov 24–28, 2026</h3>
          <span className="text-xs font-semibold text-blue-600">Standard General Shift (09:00 - 18:00)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50/70 border-b border-slate-200/80 text-slate-500 uppercase text-[11px] font-semibold tracking-wider">
              <tr>
                <th className="px-5 py-3.5">Employee</th>
                <th className="px-5 py-3.5">Department</th>
                <th className="px-5 py-3.5">Shift Window</th>
                {days.map((day) => (
                  <th key={day} className="px-4 py-3.5 text-center">{day.substring(0, 3)}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {emp.name}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    {emp.department}
                  </td>
                  <td className="px-5 py-3.5 text-slate-700 font-medium">
                    09:00 AM – 06:00 PM
                  </td>
                  {days.map((d) => (
                    <td key={d} className="px-4 py-3.5 text-center">
                      <span className="inline-block px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-medium border border-emerald-200">
                        Shift 1
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
