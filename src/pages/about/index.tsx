import React from 'react';
import { PageHeader } from '@/components/PageHeader';

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader title="About Me" subtitle="Developer, Designer, Creator." />
      <div className="prose prose-invert text-slate-400">
        <p>
          Hello! I'm Guoqing, a passionate developer based in Shanghai.
        </p>
        <p>
          I specialize in building high-quality web applications using modern technologies like React, TypeScript, and Node.js.
        </p>
        {/* Add more content here */}
      </div>
    </div>
  );
}

