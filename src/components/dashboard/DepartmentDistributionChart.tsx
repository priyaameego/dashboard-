import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useApp } from '../../context/AppContext';

export const DepartmentDistributionChart: React.FC = () => {
  const { nonTechEmployees, techEmployees, unassignedEmployees, totalEmployees } = useApp();

  const data = [
    { name: 'Non Technology', value: nonTechEmployees, color: '#3b82f6' }, // Blue
    { name: 'Technology', value: techEmployees, color: '#8b5cf6' },       // Purple
    { name: 'Unassigned', value: unassignedEmployees, color: '#06b6d4' },   // Cyan
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0];
      const percentage = totalEmployees > 0 ? Math.round((item.value / totalEmployees) * 100) : 0;
      return (
        <div className="bg-slate-900 text-white px-3 py-2 rounded-lg text-xs shadow-lg border border-slate-800">
          <p className="font-semibold text-slate-200">{item.name}</p>
          <p className="text-blue-400 font-bold mt-0.5">
            {item.value} employee{item.value !== 1 ? 's' : ''} ({percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-slate-900">Department distribution</h3>
      </div>

      <div className="relative w-full h-56 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<CustomTooltip />} />
            <Pie
              data={data}
              innerRadius={58}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
              stroke="transparent"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-bold text-slate-800 leading-none">{totalEmployees}</span>
          <span className="text-[11px] font-medium text-slate-400 mt-1">Total Staff</span>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100">
        {data.map((item) => (
          <div key={item.name} className="flex flex-col items-center text-center">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs font-semibold text-slate-700">{item.value}</span>
            </div>
            <span className="text-[10px] text-slate-400 truncate max-w-full">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
