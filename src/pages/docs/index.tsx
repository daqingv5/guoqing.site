import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { SpotlightCard } from '@/components/SpotlightCard';
import { FileText, Folder } from 'lucide-react';

export default function DocsPage() {
  const docs = [
    { title: "Linux Server Setup Guide", category: "DevOps", count: "12 articles" },
    { title: "Docker Containerization", category: "DevOps", count: "8 articles" },
    { title: "React Best Practices", category: "Frontend", count: "15 articles" },
    { title: "UmiJS Framework", category: "Frontend", count: "5 articles" },
  ];

  return (
    <div>
      <PageHeader title="Documentation" subtitle="Systematic guides and knowledge base." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {docs.map((doc, idx) => (
          <SpotlightCard key={idx} className="p-6 flex items-center gap-4">
             <div className="p-3 bg-orange-100 dark:bg-orange-500/10 rounded-xl text-orange-500">
               <Folder size={24} />
             </div>
             <div>
               <h3 className="text-lg font-bold text-slate-800 dark:text-white">{doc.title}</h3>
               <div className="flex gap-2 text-sm text-slate-500 dark:text-slate-400 mt-1">
                 <span>{doc.category}</span>
                 <span>•</span>
                 <span>{doc.count}</span>
               </div>
             </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}

