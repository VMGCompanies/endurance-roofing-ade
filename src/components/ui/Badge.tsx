import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'green' | 'amber' | 'red' | 'blue' | 'gray' | 'navy';
  size?: 'sm' | 'md';
}

const variantClasses: Record<string, string> = {
  green: 'bg-green-100 text-green-800 border border-green-200',
  amber: 'bg-amber-100 text-amber-800 border border-amber-200',
  red: 'bg-red-100 text-red-800 border border-red-200',
  blue: 'bg-blue-100 text-blue-800 border border-blue-200',
  gray: 'bg-gray-100 text-gray-600 border border-gray-200',
  navy: 'bg-[#1A3A5C] text-white',
};

export function Badge({ children, variant = 'gray', size = 'sm' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center font-medium rounded ${size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'} ${variantClasses[variant]}`}>
      {children}
    </span>
  );
}
