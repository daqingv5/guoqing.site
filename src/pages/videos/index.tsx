import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { SpotlightCard } from '@/components/SpotlightCard';
import { Play } from 'lucide-react';

export default function VideosPage() {
  return (
    <div>
      <PageHeader title="Video Tutorials" subtitle="Watch and learn from my screencasts." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <SpotlightCard key={i} className="group overflow-hidden">
            <div className="aspect-video bg-slate-200 dark:bg-white/5 relative flex items-center justify-center">
              <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play size={20} className="text-white fill-white ml-1" />
              </div>
            </div>
            <div className="p-4">
              <span className="text-xs font-mono text-red-500 mb-1 block">YouTube</span>
              <h3 className="font-bold text-slate-800 dark:text-white mb-2">Tutorial Video Title #{i}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Basic introduction to web development...</p>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}

