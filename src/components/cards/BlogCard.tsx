import React from 'react';
import { FeatureCard } from './FeatureCard';
import { ArrowUpRight, Clock } from 'lucide-react';

interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  onClick?: () => void;
  className?: string;
}

export const BlogCard: React.FC<BlogCardProps> = ({ title, excerpt, date, readTime, tags, onClick, className }) => {
  return (
    <FeatureCard onClick={onClick} className={`flex flex-col justify-between group ${className}`}>
      <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1 group-hover:-translate-y-1">
        <ArrowUpRight className="text-slate-400 dark:text-white" />
      </div>
      
      <div>
        <div className="flex gap-2 mb-4">
          {tags.map(tag => (
            <span key={tag} className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {title}
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2">
          {excerpt}
        </p>
      </div>

      <div className="flex items-center gap-4 mt-6 text-xs font-medium text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-white/5 pt-4">
        <span>{date}</span>
        <span className="flex items-center gap-1"><Clock size={12} /> {readTime}</span>
      </div>
    </FeatureCard>
  );
};

