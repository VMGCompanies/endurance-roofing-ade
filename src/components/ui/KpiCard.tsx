import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string;
  delta: string;
  deltaPositive: boolean;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
  onClick?: () => void;
}

export function KpiCard({ title, value, delta, deltaPositive, icon: Icon, iconColor, iconBg, onClick }: KpiCardProps) {
  return (
    <div
      className={`bg-white rounded-lg shadow-sm border border-[#E2E8F0] p-5 flex items-start gap-4 ${onClick ? 'cursor-pointer hover:shadow-md transition-shadow' : ''}`}
      onClick={onClick}
    >
      <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${iconBg}`}>
        <Icon className={`w-6 h-6 ${iconColor}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-[#64748B] font-medium truncate">{title}</p>
        <p className="text-2xl font-bold text-[#1A202C] mt-0.5">{value}</p>
        <span className={`inline-flex items-center text-xs font-medium mt-1 px-1.5 py-0.5 rounded ${deltaPositive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {deltaPositive ? '▲' : '▼'} {delta}
        </span>
      </div>
    </div>
  );
}
