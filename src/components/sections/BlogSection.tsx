import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { history } from 'umi';

const posts = [
  { id: 1, title: "构建个人数字花园：从零开始的设计", excerpt: "如何使用 Umi, React 和 Tailwind CSS 打造高颜值个人网站。", date: "2024年3月20日", read: "5 分钟" },
  { id: 2, title: "深入理解 React Server Components", excerpt: "探索 React 渲染模式的未来以及对前端架构的影响。", date: "2024年3月15日", read: "12 分钟" },
  { id: 3, title: "像素级完美：UI 设计的细节之美", excerpt: "为什么细节决定成败？探讨界面设计中的微交互与排版。", date: "2024年2月28日", read: "8 分钟" },
];

export const BlogSection = () => {
  return (
    <section className="py-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <span className="w-2 h-8 bg-indigo-500 rounded-full"></span>
          最新文章
        </h2>
        <button 
          onClick={() => history.push('/blog')} 
          className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-sm hover:shadow"
        >
          查看全部 
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="space-y-4">
        {posts.map((post, idx) => (
          <motion.div 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group relative bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 rounded-2xl p-6 hover:shadow-lg hover:border-indigo-500/30 transition-all cursor-pointer"
            onClick={() => history.push('/blog')}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-500 transition-colors mb-2">
                  {post.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm max-w-2xl">
                  {post.excerpt}
                </p>
              </div>
              
              <div className="flex items-center gap-4 text-xs font-mono text-slate-400 shrink-0">
                 <div className="flex items-center gap-1 bg-slate-100 dark:bg-white/5 px-2 py-1 rounded">
                   <Calendar size={12} /> {post.date}
                 </div>
                 <div className="flex items-center gap-1">
                   <Clock size={12} /> {post.read}
                 </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
