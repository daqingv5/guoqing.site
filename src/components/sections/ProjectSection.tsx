import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, ExternalLink, Star } from 'lucide-react';
import { history } from 'umi';

const projects = [
  { 
    title: "Cherry Studio", 
    desc: "强大的跨平台 AI 客户端，支持 GPT-4, Claude 以及本地模型。", 
    tags: ["Electron", "React", "Rust"],
    stars: "1.2k",
    bg: "bg-gradient-to-br from-pink-500 to-rose-600"
  },
  { 
    title: "IndexTTS", 
    desc: "高性能本地语音合成引擎，专为边缘设备优化。", 
    tags: ["Python", "C++", "ONNX"],
    stars: "843",
    bg: "bg-gradient-to-br from-blue-500 to-cyan-600"
  }
];

export const ProjectSection = () => {
  return (
    <section className="py-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
          精选项目
        </h2>
        <button 
          onClick={() => history.push('/projects')} 
          className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-sm hover:shadow"
        >
          更多项目 
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer"
            onClick={() => history.push('/projects')}
          >
            {/* Background */}
            <div className={`absolute inset-0 ${project.bg} opacity-90 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100`} />
            
            {/* Noise Overlay */}
            <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />

            {/* Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
              <div className="flex justify-between items-start">
                 <div className="bg-white/20 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-xs font-mono flex items-center gap-1">
                   <Star size={12} className="fill-current" /> {project.stars} Stars
                 </div>
                 <div className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                   <ArrowRight size={20} />
                 </div>
              </div>

              <div>
                <h3 className="text-3xl font-bold mb-2">{project.title}</h3>
                <p className="text-white/80 mb-6 max-w-sm line-clamp-2">{project.desc}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-black/20 backdrop-blur rounded text-xs border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
