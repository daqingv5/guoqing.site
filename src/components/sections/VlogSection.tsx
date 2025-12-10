import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Clock, Eye } from 'lucide-react';
import { history } from 'umi';

const vlogs = [
  { 
    id: 1,
    title: "东京游记：迷失在霓虹灯下的夜晚", 
    date: "2024.03", 
    duration: "12:45",
    views: "2.4k",
    cover: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1000&auto=format&fit=crop"
  },
  { 
    id: 2,
    title: "我的极简桌面设置 Desktop Setup 2024", 
    date: "2024.02", 
    duration: "08:20",
    views: "5.1k",
    cover: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1000&auto=format&fit=crop"
  },
  { 
    id: 3,
    title: "周末 Coding Vlog：开发个人网站幕后", 
    date: "2024.01", 
    duration: "15:10",
    views: "1.8k",
    cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop"
  }
];

export const VlogSection = () => {
  return (
    <section className="py-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <span className="w-2 h-8 bg-rose-500 rounded-full"></span>
          生活 Vlog
        </h2>
        <button 
          onClick={() => history.push('/videos')} 
          className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-sm hover:shadow"
        >
          更多视频 
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {vlogs.map((vlog, idx) => (
          <motion.div 
            key={vlog.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group cursor-pointer"
            onClick={() => history.push('/videos')}
          >
            {/* Video Thumbnail */}
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-slate-100 dark:bg-white/5">
              <img 
                src={vlog.cover} 
                alt={vlog.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 transition-all duration-300 group-hover:scale-110 group-hover:bg-rose-500 group-hover:border-rose-500">
                  <Play size={24} className="text-white fill-white ml-1" />
                </div>
              </div>

              {/* Duration Badge */}
              <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/60 backdrop-blur rounded text-xs text-white font-mono">
                {vlog.duration}
              </div>
            </div>

            {/* Info */}
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 line-clamp-2 mb-2 group-hover:text-rose-500 transition-colors">
                {vlog.title}
              </h3>
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1"><Clock size={12} /> {vlog.date}</span>
                <span className="flex items-center gap-1"><Eye size={12} /> {vlog.views}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
