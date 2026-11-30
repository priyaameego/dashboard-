import React, { useState } from 'react';
import { 
  Wallet, 
  IndianRupee, 
  Calendar, 
  Download, 
  CheckCircle, 
  Clock, 
  FileText, 
  CreditCard,
  Building,
  Printer,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RunPayrollModal } from '../../components/modals/RunPayrollModal';

export const Payroll: React.FC = () => {
  const { 
    currentPayrollStatus, 
    currentPayrollMonth, 
    lastPayrollAmount, 
    lastPayrollStatus,
    totalEmployees,
    employees
  } = useApp();

  const [runPayrollOpen, setRunPayrollOpen] = useState(false);
  const [selectedPayslipEmp, setSelectedPayslipEmp] = useState<any | null>(null);

  const pastRuns = [
    { id: 'PAY-202611', month: 'November 2026', status: currentPayrollStatus, netAmount: '₹29,371', date: currentPayrollStatus === 'Paid' ? 'Nov 24, 2026' : 'Pending', employeesCount: totalEmployees },
    { id: 'PAY-202610', month: 'October 2026', status: 'Paid', netAmount: '₹1,84,500', date: 'Oct 31, 2026', employeesCount: 7 },
    { id: 'PAY-202609', month: 'September 2026', status: 'Paid', netAmount: '₹1,68,200', date: 'Sep 30, 2026', employeesCount: 7 },
    { id: 'PAY-202608', month: 'August 2026', status: 'Paid', netAmount: '₹1,52,000', date: 'Aug 31, 2026', employeesCount: 6 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Payroll Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 font-normal">
            Execute salary disbursements, download payslips, manage deductions, and audit bank orders.
          </p>
        </div>

        <button
          onClick={() => setRunPayrollOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#0080ff] hover:bg-[#0070e0] text-white font-medium text-xs sm:text-sm rounded-xl shadow-sm transition cursor-pointer self-start sm:self-auto"
        >
          <Wallet className="w-4 h-4" />
          <span>{currentPayrollStatus === 'Paid' ? 'View Executed Run' : 'Run November Payroll'}</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-xs font-medium text-slate-500">Current Cycle ({currentPayrollMonth})</span>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-2xl font-bold text-slate-900">{currentPayrollStatus}</span>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
              currentPayrollStatus === 'Paid' 
                ? 'bg-emerald-100 text-emerald-800' 
                : 'bg-amber-100 text-amber-800'
            }`}>
              {currentPayrollStatus === 'Paid' ? 'Disbursed' : 'Awaiting Run'}
            </span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            {currentPayrollStatus === 'Paid' ? 'All salary transfers processed' : 'Draft pending final review'}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-xs font-medium text-slate-500">Estimated Net Pay</span>
          <div className="text-2xl font-bold text-slate-900 mt-1">{lastPayrollAmount}</div>
          <span className="text-[11px] text-slate-400 mt-1 block">{lastPayrollStatus}</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-xs font-medium text-slate-500">Eligible Employees</span>
          <div className="text-2xl font-bold text-slate-900 mt-1">{totalEmployees} Members</div>
          <span className="text-[11px] text-emerald-600 mt-1 block">100% active bank accounts verified</span>
        </div>
      </div>

      {/* Individual Employee Payslips Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">November 2026 Salary Slips</h3>
          <span className="text-xs text-slate-500">Click view to generate full payslip</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50/70 border-b border-slate-200/80 text-slate-500 uppercase text-[11px] font-semibold tracking-wider">
              <tr>
                <th className="px-5 py-3.5">Employee</th>
                <th className="px-5 py-3.5">Department</th>
                <th className="px-5 py-3.5">Designation</th>
                <th className="px-5 py-3.5">Gross Pay</th>
                <th className="px-5 py-3.5">Deductions</th>
                <th className="px-5 py-3.5">Net Payout</th>
                <th className="px-5 py-3.5 text-right">Payslip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {employees.map((emp) => {
                const monthlyGross = Math.round(emp.salary / 12);
                const deductions = Math.round(monthlyGross * 0.12);
                const net = monthlyGross - deductions;

                return (
                  <tr key={emp.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-5 py-3.5 font-semibold text-slate-900">
                      {emp.name}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">
                      {emp.department}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">
                      {emp.role}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-slate-800">
                      ₹{monthlyGross.toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-3.5 text-rose-600">
                      -₹{deductions.toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-3.5 font-bold text-emerald-600">
                      ₹{net.toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => setSelectedPayslipEmp({ ...emp, monthlyGross, deductions, net })}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold rounded-lg transition cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View Payslip</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Past Payroll History */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">Historical Payroll Runs</h3>
        </div>

        <div className="divide-y divide-slate-100 text-xs sm:text-sm">
          {pastRuns.map((run) => (
            <div key={run.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  ₹
                </div>
                <div>
                  <div className="font-bold text-slate-900">{run.month}</div>
                  <div className="text-[11px] text-slate-400">{run.employeesCount} Employees · Disbursed on {run.date}</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-bold text-slate-900">{run.netAmount}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                  run.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                }`}>
                  {run.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payslip Modal */}
      {selectedPayslipEmp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full max-w-lg border border-slate-200 shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span className="font-bold text-sm">PayroleHR Salary Slip — Nov 2026</span>
              </div>
              <button onClick={() => setSelectedPayslipEmp(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="p-6 space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <div className="text-lg font-bold text-slate-900">{selectedPayslipEmp.name}</div>
                <div className="text-xs text-slate-500">{selectedPayslipEmp.role} · {selectedPayslipEmp.department}</div>
                <div className="text-xs text-slate-400 font-mono mt-0.5">Emp ID: {selectedPayslipEmp.id}</div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5">
                  <div className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Earnings</div>
                  <div className="flex justify-between">
                    <span>Basic Pay:</span>
                    <span className="font-medium text-slate-900">₹{Math.round(selectedPayslipEmp.monthlyGross * 0.5).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>HRA:</span>
                    <span className="font-medium text-slate-900">₹{Math.round(selectedPayslipEmp.monthlyGross * 0.3).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Special Allowance:</span>
                    <span className="font-medium text-slate-900">₹{Math.round(selectedPayslipEmp.monthlyGross * 0.2).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-slate-200 font-bold text-slate-900">
                    <span>Gross Earnings:</span>
                    <span>₹{selectedPayslipEmp.monthlyGross.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5">
                  <div className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Deductions</div>
                  <div className="flex justify-between">
                    <span>PF (12%):</span>
                    <span className="text-rose-600">-₹{Math.round(selectedPayslipEmp.deductions * 0.7).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Professional Tax:</span>
                    <span className="text-rose-600">-₹200</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Insurance / TDS:</span>
                    <span className="text-rose-600">-₹{Math.round(selectedPayslipEmp.deductions * 0.3 - 200).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-slate-200 font-bold text-slate-900">
                    <span>Total Deductions:</span>
                    <span className="text-rose-600">-₹{selectedPayslipEmp.deductions.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wider">Net Amount Deposited</span>
                  <div className="text-xl font-bold text-emerald-900">₹{selectedPayslipEmp.net.toLocaleString('en-IN')}</div>
                </div>
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Slip</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <RunPayrollModal
        isOpen={runPayrollOpen}
        onClose={() => setRunPayrollOpen(false)}
      />
    </div>
  );
};
