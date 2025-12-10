import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { SpotlightCard } from '@/components/SpotlightCard';
import { Github, ExternalLink } from 'lucide-react';

export default function ProjectsPage() {
  const projects = [
    { name: "IndexTTS", desc: "Local TTS Engine optimized for speed.", stars: 128 },
    { name: "Cherry Studio", desc: "Cross-platform AI Client.", stars: 843 },
    { name: "QNAS Mini", desc: "Open Source NAS Hardware.", stars: 56 },
  ];

  return (
    <div>
      <PageHeader title="Projects" subtitle="Open source contributions and personal experiments." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, idx) => (
          <SpotlightCard key={idx} className="p-8 flex flex-col h-64">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{project.name}</h3>
              <p className="text-slate-600 dark:text-slate-400">{project.desc}</p>
            </div>
            <div className="flex gap-4 mt-4">
               <button className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300 hover:text-primary-500 dark:hover:text-white transition-colors">
                 <Github size={16} /> Source
               </button>
               <button className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300 hover:text-primary-500 dark:hover:text-white transition-colors">
                 <ExternalLink size={16} /> Demo
               </button>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}

