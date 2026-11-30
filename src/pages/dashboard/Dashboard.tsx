import React, { useState } from 'react';
import { 
  Users, 
  UserCheck, 
  Building2, 
  CalendarCheck, 
  UserMinus, 
  CalendarClock, 
  Landmark, 
  Wallet, 
  IndianRupee, 
  Plus,
  RotateCcw
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/dashboard/StatCard';
import { PayrollTrendChart } from '../../components/dashboard/PayrollTrendChart';
import { DepartmentDistributionChart } from '../../components/dashboard/DepartmentDistributionChart';
import { AddEmployeeModal } from '../../components/modals/AddEmployeeModal';
import { RunPayrollModal } from '../../components/modals/RunPayrollModal';
import { useNavigate } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const { 
    totalEmployees, 
    activeEmployees, 
    nonTechEmployees, 
    unassignedEmployees, 
    techEmployees,
    todayAttendanceRatio,
    attendanceBreakdown,
    onLeaveCount,
    pendingLeavesCount,
    activeLoansCount,
    currentPayrollStatus,
    currentPayrollMonth,
    lastPayrollAmount,
    lastPayrollStatus,
    resetToDemoData
  } = useApp();

  const navigate = useNavigate();
  const [addEmployeeOpen, setAddEmployeeOpen] = useState(false);
  const [runPayrollOpen, setRunPayrollOpen] = useState(false);

  const attendanceSubtitle = `Late ${attendanceBreakdown.late} · On leave ${attendanceBreakdown.onLeave} · Absent ${attendanceBreakdown.absent} · Not marked ${attendanceBreakdown.notMarked}`;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Title & Actions Header (Matches Screenshot exactly) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-normal">
            Overview of workforce and payroll for your institution.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* Reset button to restore demo data if user deletes/adds */}
          <button
            onClick={resetToDemoData}
            title="Reset to exact screenshot demo numbers"
            className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-700 text-xs font-medium rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Reset Demo</span>
          </button>

          {/* + Add employee button */}
          <button
            onClick={() => setAddEmployeeOpen(true)}
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-slate-300 text-slate-700 font-medium text-xs sm:text-sm rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition cursor-pointer"
          >
            <Plus className="w-4 h-4 text-slate-600" />
            <span>Add employee</span>
          </button>

          {/* Run payroll button */}
          <button
            onClick={() => setRunPayrollOpen(true)}
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-[#0080ff] hover:bg-[#0070e0] text-white font-medium text-xs sm:text-sm rounded-xl shadow-sm shadow-blue-500/20 transition cursor-pointer"
          >
            <Wallet className="w-4 h-4 text-white" />
            <span>Run payroll</span>
          </button>
        </div>
      </div>

      {/* 11 Statistic Cards in a single unified 4-column responsive grid matching Screenshot */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Row 1: Cards 1 - 4 */}
        {/* 1. Total Employees */}
        <StatCard
          title="Total Employees"
          value={totalEmployees}
          icon={<Users className="w-5 h-5 text-[#8b5cf6]" />}
          onClick={() => navigate('/employees')}
        />

        {/* 2. Active */}
        <StatCard
          title="Active"
          value={activeEmployees}
          icon={<UserCheck className="w-5 h-5 text-[#10b981]" />}
          onClick={() => navigate('/employees')}
        />

        {/* 3. Non Technology */}
        <StatCard
          title="Non Technology"
          value={nonTechEmployees}
          subtitle="Staff in this department"
          icon={<Building2 className="w-5 h-5 text-[#0284c7]" />}
          onClick={() => navigate('/employees')}
        />

        {/* 4. Unassigned */}
        <StatCard
          title="Unassigned"
          value={unassignedEmployees}
          subtitle="Staff in this department"
          icon={<Building2 className="w-5 h-5 text-[#0284c7]" />}
          onClick={() => navigate('/employees')}
        />

        {/* Row 2: Cards 5 - 8 */}
        {/* 5. Technology */}
        <StatCard
          title="Technology"
          value={techEmployees}
          subtitle="Staff in this department"
          icon={<Building2 className="w-5 h-5 text-[#0284c7]" />}
          onClick={() => navigate('/employees')}
        />

        {/* 6. Today's attendance */}
        <StatCard
          title="Today's attendance"
          value={todayAttendanceRatio}
          subtitle={attendanceSubtitle}
          icon={<CalendarCheck className="w-5 h-5 text-[#10b981]" />}
          onClick={() => navigate('/attendance')}
        />

        {/* 7. On Leave */}
        <StatCard
          title="On Leave"
          value={onLeaveCount}
          icon={<UserMinus className="w-5 h-5 text-[#f43f5e]" />}
          onClick={() => navigate('/leaves')}
        />

        {/* 8. Pending Leaves */}
        <StatCard
          title="Pending Leaves"
          value={pendingLeavesCount}
          icon={<CalendarClock className="w-5 h-5 text-[#f97316]" />}
          onClick={() => navigate('/leaves')}
        />

        {/* Row 3: Cards 9 - 11 (in the same 4-column grid, matching screenshot) */}
        {/* 9. Active Loans */}
        <StatCard
          title="Active Loans"
          value={activeLoansCount}
          icon={<Landmark className="w-5 h-5 text-[#a855f7]" />}
          onClick={() => navigate('/payroll')}
        />

        {/* 10. This month's payroll (Nov 2026) */}
        <StatCard
          title={`This month's payroll (${currentPayrollMonth})`}
          value={currentPayrollStatus}
          subtitle={currentPayrollStatus === 'Paid' ? 'Disbursed and closed' : 'No month paid yet'}
          icon={<Wallet className="w-5 h-5 text-[#a855f7]" />}
          onClick={() => setRunPayrollOpen(true)}
        />

        {/* 11. Last payroll */}
        <StatCard
          title="Last payroll"
          value={lastPayrollAmount}
          subtitle={lastPayrollStatus}
          icon={<IndianRupee className="w-5 h-5 text-[#8b5cf6]" />}
          onClick={() => navigate('/payroll')}
        />
      </div>

      {/* Visual Analytics Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
        {/* Payroll Trend (Net paid) — 2 Columns wide */}
        <div className="lg:col-span-2">
          <PayrollTrendChart />
        </div>

        {/* Department Distribution — 1 Column wide */}
        <div className="lg:col-span-1">
          <DepartmentDistributionChart />
        </div>
      </div>

      {/* Modals */}
      <AddEmployeeModal
        isOpen={addEmployeeOpen}
        onClose={() => setAddEmployeeOpen(false)}
      />

      <RunPayrollModal
        isOpen={runPayrollOpen}
        onClose={() => setRunPayrollOpen(false)}
      />
    </div>
  );
};
