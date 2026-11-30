import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useApp } from '../../context/AppContext';

export const PayrollTrendChart: React.FC = () => {
  const { payrollTrendData } = useApp();

  const formatYAxis = (tick: number) => {
    if (tick === 0) return '0';
    if (tick >= 100000) return `${(tick / 100000).toFixed(1)}L`;
    return `${tick}`;
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white px-3 py-2 rounded-lg text-xs shadow-lg border border-slate-800">
          <p className="font-semibold text-slate-300">{label}</p>
          <p className="text-indigo-400 font-bold mt-0.5">
            ₹{payload[0].value.toLocaleString('en-IN')} (Net Paid)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base font-bold text-slate-900">Payroll trend (Net paid)</h3>
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#5850ec]" />
          <span className="text-xs text-slate-500 font-medium">Net Disbursed</span>
        </div>
      </div>

      <div className="w-full h-64 mt-auto">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={payrollTrendData}
            margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
            barSize={44}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              tickFormatter={formatYAxis}
              domain={[0, 200000]}
              ticks={[0, 140000, 180000]}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
            <Bar
              dataKey="netPaid"
              fill="#5850ec"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
