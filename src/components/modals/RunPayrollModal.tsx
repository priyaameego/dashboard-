import React, { useState } from 'react';
import { X, Wallet, CheckCircle, ArrowRight, ShieldCheck, Banknote, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../../context/AppContext';

interface RunPayrollModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RunPayrollModal: React.FC<RunPayrollModalProps> = ({ isOpen, onClose }) => {
  const { currentPayrollMonth, totalEmployees, currentPayrollStatus, runPayroll } = useApp();
  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(currentPayrollStatus === 'Paid');

  if (!isOpen) return null;

  const handleExecutePayroll = async () => {
    setProcessing(true);
    await runPayroll();
    setProcessing(false);
    setCompleted(true);

    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // safe fallback
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-lg border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Run Payroll — {currentPayrollMonth}</h3>
              <p className="text-xs text-slate-500">Review payroll cycle and approve disbursement</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          {completed ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-slate-900">Payroll Successfully Executed!</h4>
                <p className="text-sm text-slate-500 mt-1">
                  Net amount of <span className="font-bold text-slate-900">₹29,371</span> has been approved for transfer to {totalEmployees} active employees.
                </p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-left text-xs text-emerald-800 space-y-1">
                <div className="flex justify-between">
                  <span>Batch Reference:</span>
                  <span className="font-mono font-bold">PAY-202611-0082</span>
                </div>
                <div className="flex justify-between">
                  <span>Execution Timestamp:</span>
                  <span>{new Date().toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Status:</span>
                  <span className="font-semibold text-emerald-700">Processed & Paid</span>
                </div>
              </div>
              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm rounded-xl transition"
                >
                  Done & Close
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Summary cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Eligible Staff</span>
                  <div className="text-xl font-bold text-slate-900 mt-1">{totalEmployees} Members</div>
                  <span className="text-[10px] text-emerald-600 font-medium">100% active</span>
                </div>
                <div className="p-3.5 bg-blue-50/50 rounded-xl border border-blue-100">
                  <span className="text-[11px] font-semibold text-blue-500 uppercase tracking-wide">Net Payout</span>
                  <div className="text-xl font-bold text-blue-900 mt-1">₹29,371</div>
                  <span className="text-[10px] text-blue-600 font-medium">Nov 2026</span>
                </div>
              </div>

              {/* Deductions table */}
              <div className="border border-slate-200/80 rounded-xl overflow-hidden text-xs">
                <div className="bg-slate-50 px-4 py-2.5 font-semibold text-slate-600 border-b border-slate-200/80">
                  Calculation Breakdown
                </div>
                <div className="divide-y divide-slate-100 p-2 space-y-1">
                  <div className="flex justify-between px-2 py-1.5 text-slate-600">
                    <span>Gross Base Pay:</span>
                    <span className="font-medium text-slate-900">₹35,000</span>
                  </div>
                  <div className="flex justify-between px-2 py-1.5 text-slate-600">
                    <span>Provident Fund (PF):</span>
                    <span className="text-rose-600">- ₹2,800</span>
                  </div>
                  <div className="flex justify-between px-2 py-1.5 text-slate-600">
                    <span>ESI & Health Insurance:</span>
                    <span className="text-rose-600">- ₹1,200</span>
                  </div>
                  <div className="flex justify-between px-2 py-1.5 text-slate-600">
                    <span>Professional Tax / TDS:</span>
                    <span className="text-rose-600">- ₹1,629</span>
                  </div>
                  <div className="flex justify-between px-2 py-2 bg-slate-50 font-bold text-slate-900 rounded-lg">
                    <span>Total Net Disbursed:</span>
                    <span className="text-blue-600 text-sm">₹29,371</span>
                  </div>
                </div>
              </div>

              {/* Security info */}
              <div className="flex items-center gap-2 p-3 bg-amber-50 rounded-xl border border-amber-100 text-amber-800 text-xs">
                <ShieldCheck className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>Review has passed automatic tax validation. Ready for one-click settlement.</span>
              </div>

              {/* Actions */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleExecutePayroll}
                  disabled={processing}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition shadow-md shadow-blue-500/20 flex items-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {processing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Processing Disbursal...</span>
                    </>
                  ) : (
                    <>
                      <Banknote className="w-4 h-4" />
                      <span>Confirm & Run Payroll</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
