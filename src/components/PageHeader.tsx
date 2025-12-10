import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle }) => (
  <div className="mb-12">
    <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">{title}</h1>
    <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl">{subtitle}</p>
    <div className="h-px w-full bg-slate-200 dark:bg-white/10 mt-8"></div>
  </div>
);

