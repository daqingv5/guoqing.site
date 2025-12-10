import React from 'react';
import { FeatureCard } from './FeatureCard';
import { Github, Star, GitFork } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  desc: string;
  tech: string[];
  stars: number;
  color?: string; // hex color for accent
  onClick?: () => void;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ title, desc, tech, stars, color = "#3b82f6", onClick, className }) => {
  return (
    <FeatureCard onClick={onClick} className={`bg-slate-50 dark:bg-[#0f0f10] ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg" style={{ backgroundColor: color }}>
          <Github size={20} />
        </div>
        <div className="flex items-center gap-1 text-slate-500 text-xs font-mono bg-white dark:bg-white/5 px-2 py-1 rounded-full border border-slate-200 dark:border-white/10">
          <Star size={10} className="fill-current" />
          {stars}
        </div>
      </div>

      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">{desc}</p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {tech.map(t => (
          <span key={t} className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">#{t}</span>
        ))}
      </div>
    </FeatureCard>
  );
};

