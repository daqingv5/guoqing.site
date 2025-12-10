import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { SpotlightCard } from '@/components/SpotlightCard';

export default function BlogPage() {
  const posts = [
    { title: "Building a Digital Garden", date: "2024-03-15", category: "Engineering" },
    { title: "Understanding React Server Components", date: "2024-03-10", category: "React" },
    { title: "The Art of Pixel Perfection", date: "2024-02-28", category: "Design" },
  ];

  return (
    <div>
      <PageHeader title="Blog" subtitle="Thoughts, tutorials and insights about software engineering." />
      <div className="grid gap-4">
        {posts.map((post, idx) => (
          <SpotlightCard key={idx} className="p-6">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs text-primary-500 font-mono mb-2 block">{post.category}</span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary-500 transition-colors">{post.title}</h3>
              </div>
              <span className="text-slate-500 text-sm">{post.date}</span>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}

