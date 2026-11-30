import React from 'react';
import { UserMinus, CheckCircle2, AlertTriangle, FileText, KeyRound } from 'lucide-react';

export const Offboarding: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Employee Offboarding
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 font-normal">
          Manage employee resignations, exit clearance, asset returns, and final settlement calculations.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] text-center py-10">
        <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">Zero Active Offboardings</h3>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mt-1">
          All 8 organization members are currently in Active standing. No resignation or separation processes are pending at this time.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-6 space-y-3">
        <h3 className="font-bold text-sm text-slate-900">Standard Exit Protocol Checklist</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <KeyRound className="w-5 h-5 text-blue-600 mb-2" />
            <h4 className="font-semibold text-xs text-slate-900">Access Revocation</h4>
            <p className="text-[11px] text-slate-500 mt-1">Automated deprovisioning of Google Workspace, GitHub, and internal VPN credentials.</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <FileText className="w-5 h-5 text-purple-600 mb-2" />
            <h4 className="font-semibold text-xs text-slate-900">Full & Final Settlement</h4>
            <p className="text-[11px] text-slate-500 mt-1">Calculates gratuity, encashed leave balance, and pending reimbursements within 48h.</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <UserMinus className="w-5 h-5 text-emerald-600 mb-2" />
            <h4 className="font-semibold text-xs text-slate-900">Exit Interview</h4>
            <p className="text-[11px] text-slate-500 mt-1">Structured feedback survey to capture organization growth insights and NPS rating.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
