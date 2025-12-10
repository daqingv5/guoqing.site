import React from 'react';
import { PageHeader } from '@/components/PageHeader';

export default function PhotosPage() {
  return (
    <div>
      <PageHeader title="Photography" subtitle="Capturing moments in time." />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[1,2,3,4,5,6].map((i) => (
          <div key={i} className="aspect-square bg-slate-100 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-primary-500/50 transition-colors overflow-hidden group relative">
             <div className="absolute inset-0 flex items-center justify-center text-slate-400 dark:text-slate-600">
               Image {i}
             </div>
             {/* Replace with actual img tags */}
             {/* <img src="..." className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" /> */}
          </div>
        ))}
      </div>
    </div>
  );
}

