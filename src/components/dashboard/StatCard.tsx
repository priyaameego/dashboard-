import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  iconBgColor?: string;
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  onClick,
}) => {
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-200 flex flex-col justify-between min-h-[110px] ${
        onClick ? 'cursor-pointer hover:border-slate-300' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium text-slate-500 tracking-tight">
          {title}
        </span>
        <div className="flex-shrink-0">
          {icon}
        </div>
      </div>

      <div className="mt-2">
        <div className="text-2xl font-bold text-slate-900 tracking-tight leading-none">
          {value}
        </div>
        {subtitle && (
          <p className="text-[11px] text-slate-400 mt-1.5 font-normal leading-tight">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
