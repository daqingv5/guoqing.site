import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Play, FileText, Video } from 'lucide-react';
import { history } from 'umi';

const tutorials = [
  { 
    id: 1,
    type: 'doc',
    title: "Linux 服务器运维指南", 
    desc: "从零开始搭建安全高效的 Linux 服务器环境，涵盖 SSH、防火墙及常用服务配置。", 
    icon: FileText, 
    color: "bg-blue-500",
    gradient: "from-blue-500 to-indigo-600",
    meta: "12 章节"
  },
  { 
    id: 2,
    type: 'video',
    title: "React 源码深度解析", 
    desc: "视频演示 React Fiber 架构的工作原理，手写一个简易版 React。", 
    icon: Play, 
    color: "bg-red-500",
    gradient: "from-red-500 to-rose-600",
    meta: "45 分钟"
  },
  { 
    id: 3,
    type: 'doc',
    title: "Docker 容器化实战", 
    desc: "Docker 基础概念与常用命令速查，以及 Docker Compose 多容器编排实战。", 
    icon: BookOpen, 
    color: "bg-cyan-500",
    gradient: "from-cyan-500 to-blue-600",
    meta: "8 章节"
  },
  { 
    id: 4,
    type: 'video',
    title: "Next.js 14 全栈开发", 
    desc: "使用 App Router 构建高性能 Web 应用，集成数据库与身份验证。", 
    icon: Video, 
    color: "bg-orange-500",
    gradient: "from-orange-500 to-amber-600",
    meta: "1 小时 20 分"
  },
];

export const TutorialSection = () => {
  return (
    <section className="py-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <span className="w-2 h-8 bg-purple-500 rounded-full"></span>
          精品教程
        </h2>
        <button 
          onClick={() => history.push('/docs')} 
          className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-sm hover:shadow"
        >
          查看全部 
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tutorials.map((item, idx) => (
          <motion.div 
            key={item.id}
            whileHover={{ y: -5 }}
            className={`
              relative overflow-hidden rounded-2xl p-6 cursor-pointer group
              bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5
              hover:shadow-xl transition-all duration-300
            `}
            onClick={() => history.push(item.type === 'doc' ? '/docs' : '/videos')}
          >
            {/* Distinct Background Styles based on Type */}
            {item.type === 'doc' ? (
              // Doc Style: Corner Fold / Bookmark look
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${item.gradient} opacity-10 rounded-bl-full transition-opacity group-hover:opacity-20`} />
            ) : (
              // Video Style: Play Button Glow
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
            )}

            <div className="flex items-start gap-5">
              {/* Icon Box */}
              <div className={`
                w-14 h-14 rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg
                bg-gradient-to-br ${item.gradient} group-hover:scale-110 transition-transform duration-300
              `}>
                {item.type === 'video' ? (
                  <div className="relative">
                    <Play size={24} className="ml-1 fill-white" />
                    <div className="absolute inset-0 animate-ping opacity-75 bg-white rounded-full scale-150 hidden group-hover:block" />
                  </div>
                ) : (
                  <item.icon size={28} />
                )}
              </div>

              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 transition-colors">
                    {item.title}
                  </h3>
                  
                  {/* Meta Tag */}
                  <span className={`
                    text-xs font-bold px-2 py-1 rounded border
                    ${item.type === 'doc' 
                      ? 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-500/10 dark:border-blue-500/20' 
                      : 'bg-red-50 text-red-600 border-red-100 dark:bg-red-500/10 dark:border-red-500/20'
                    }
                  `}>
                    {item.type === 'doc' ? '文档' : '视频'}
                  </span>
                </div>
                
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">
                  {item.desc}
                </p>

                <div className="flex items-center text-xs font-medium text-slate-400">
                  <span className="flex items-center gap-1">
                    {item.type === 'doc' ? <BookOpen size={14} /> : <Video size={14} />}
                    {item.meta}
                  </span>
                  
                  {/* Hover Arrow */}
                  <div className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-purple-500">
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

