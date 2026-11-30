import React from 'react';
import { CalendarCheck, Clock, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Attendance: React.FC = () => {
  const { 
    attendanceRecords, 
    todayAttendanceRatio, 
    attendanceBreakdown, 
    markAttendance 
  } = useApp();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Daily Attendance
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 font-normal">
            Track daily check-ins, punch logs, tardiness, and active presence for Nov 24, 2026.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 self-start sm:self-auto">
          <CalendarCheck className="w-4 h-4 text-emerald-600" />
          <span>Today: Nov 24, 2026</span>
        </div>
      </div>

      {/* Metric Cards matching dashboard stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-xs font-medium text-slate-500">Present Rate</span>
          <div className="text-2xl font-bold text-slate-900 mt-1">{todayAttendanceRatio}</div>
          <span className="text-[11px] text-emerald-600 font-medium">Recorded Today</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-xs font-medium text-slate-500">Late Arrivals</span>
          <div className="text-2xl font-bold text-amber-600 mt-1">{attendanceBreakdown.late}</div>
          <span className="text-[11px] text-slate-400">After 09:15 AM</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-xs font-medium text-slate-500">On Leave / Absent</span>
          <div className="text-2xl font-bold text-rose-600 mt-1">{attendanceBreakdown.onLeave + attendanceBreakdown.absent}</div>
          <span className="text-[11px] text-slate-400">Approved Absences</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-xs font-medium text-slate-500">Pending Mark</span>
          <div className="text-2xl font-bold text-blue-600 mt-1">{attendanceBreakdown.notMarked}</div>
          <span className="text-[11px] text-slate-400">Awaiting Log</span>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">Attendance Log Sheet</h3>
          <span className="text-xs text-slate-500 font-medium">Automatic Biometric Sync</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50/70 border-b border-slate-200/80 text-slate-500 uppercase text-[11px] font-semibold tracking-wider">
              <tr>
                <th className="px-5 py-3.5">Employee Name</th>
                <th className="px-5 py-3.5">Department</th>
                <th className="px-5 py-3.5">Check In</th>
                <th className="px-5 py-3.5">Check Out</th>
                <th className="px-5 py-3.5">Working Hours</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {attendanceRecords.map((att) => (
                <tr key={att.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {att.employeeName}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    {att.department}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-700">
                    {att.checkIn}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-700">
                    {att.checkOut}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    {att.workHours}
                  </td>
                  <td className="px-5 py-3.5">
                    {att.status === 'Present' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                        Present
                      </span>
                    )}
                    {att.status === 'Late' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-medium border border-amber-200">
                        <Clock className="w-3 h-3 text-amber-500" />
                        Late
                      </span>
                    )}
                    {att.status === 'Absent' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-xs font-medium border border-rose-200">
                        Absent
                      </span>
                    )}
                    {att.status === 'Not Marked' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-medium border border-slate-200">
                        <AlertCircle className="w-3 h-3 text-slate-400" />
                        Not Marked
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => markAttendance(att.id, 'Present')}
                        className={`px-2 py-1 text-xs font-medium rounded-lg transition cursor-pointer ${
                          att.status === 'Present' 
                            ? 'bg-emerald-600 text-white font-semibold' 
                            : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        Present
                      </button>
                      <button
                        onClick={() => markAttendance(att.id, 'Late')}
                        className={`px-2 py-1 text-xs font-medium rounded-lg transition cursor-pointer ${
                          att.status === 'Late' 
                            ? 'bg-amber-600 text-white font-semibold' 
                            : 'bg-amber-50 hover:bg-amber-100 text-amber-700'
                        }`}
                      >
                        Late
                      </button>
                    </div>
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
