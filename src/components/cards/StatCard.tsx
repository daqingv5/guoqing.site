import React from 'react';
import { FeatureCard } from './FeatureCard';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  onClick?: () => void;
  className?: string;
  color?: string; // Tailwind color class for icon bg
}

export const StatCard: React.FC<StatCardProps> = ({ icon, label, value, onClick, className, color = "bg-blue-500" }) => {
  return (
    <FeatureCard onClick={onClick} className={`flex items-center gap-4 ${className}`}>
       <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-md ${color}`}>
         {icon}
       </div>
       <div>
         <div className="text-2xl font-bold text-slate-800 dark:text-white">{value}</div>
         <div className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">{label}</div>
       </div>
    </FeatureCard>
  );
};

