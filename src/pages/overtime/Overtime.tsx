import React, { useState } from 'react';
import { TrendingUp, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Overtime: React.FC = () => {
  const { overtimeRecords } = useApp();
  const [records, setRecords] = useState(overtimeRecords);

  const approveRecord = (id: string) => {
    setRecords(prev => prev.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
  };

  const totalOvertimePayout = records.reduce((acc, curr) => acc + (curr.status === 'Approved' ? curr.totalPay : 0), 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Overtime Tracker
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 font-normal">
          Review additional billable hours logged outside standard 9-hour work windows.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-xs font-medium text-slate-500">Approved OT Payout</span>
          <div className="text-2xl font-bold text-slate-900 mt-1">₹{totalOvertimePayout.toLocaleString('en-IN')}</div>
          <span className="text-[11px] text-emerald-600 font-medium">Added to next payroll cycle</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-xs font-medium text-slate-500">Total Hours Logged</span>
          <div className="text-2xl font-bold text-blue-600 mt-1">9.5 Hours</div>
          <span className="text-[11px] text-slate-400">Recorded for November</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-xs font-medium text-slate-500">Hourly OT Rate Multiplier</span>
          <div className="text-2xl font-bold text-purple-600 mt-1">1.5x Base</div>
          <span className="text-[11px] text-slate-400">Statutory labor compliance</span>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">Overtime Log Sheet</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50/70 border-b border-slate-200/80 text-slate-500 uppercase text-[11px] font-semibold tracking-wider">
              <tr>
                <th className="px-5 py-3.5">Employee</th>
                <th className="px-5 py-3.5">Department</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Hours</th>
                <th className="px-5 py-3.5">Hourly Rate</th>
                <th className="px-5 py-3.5">Calculated Pay</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-3.5 font-semibold text-slate-900">{r.employeeName}</td>
                  <td className="px-5 py-3.5 text-slate-600">{r.department}</td>
                  <td className="px-5 py-3.5 text-slate-600">{r.date}</td>
                  <td className="px-5 py-3.5 font-bold text-slate-900">{r.hours}h</td>
                  <td className="px-5 py-3.5 text-slate-600">₹{r.ratePerHour}/hr</td>
                  <td className="px-5 py-3.5 font-bold text-emerald-600">₹{r.totalPay}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                      r.status === 'Approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                    }`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    {r.status === 'Pending' ? (
                      <button
                        onClick={() => approveRecord(r.id)}
                        className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg cursor-pointer transition"
                      >
                        Approve
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400">Approved</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
