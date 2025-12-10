import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { SpotlightCard } from '@/components/SpotlightCard';
import { ArrowRight } from 'lucide-react';

export default function ToolsPage() {
  const tools = [
    { name: "JSON Formatter", desc: "Validate and format JSON data." },
    { name: "Base64 Converter", desc: "Encode and decode Base64 strings." },
    { name: "Color Picker", desc: "Get HEX, RGB, and HSL color codes." },
    { name: "Timestamp Converter", desc: "Convert Unix timestamp to date." },
  ];

  return (
    <div>
      <PageHeader title="Web Tools" subtitle="Small utilities for daily development." />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tools.map((tool, idx) => (
          <SpotlightCard key={idx} className="p-6 flex flex-col justify-between h-40">
            <h3 className="font-bold text-slate-800 dark:text-white">{tool.name}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">{tool.desc}</p>
            <div className="mt-auto pt-4 flex justify-end text-primary-500">
               <ArrowRight size={16} />
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}

