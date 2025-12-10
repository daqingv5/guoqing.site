import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Bot, Image as ImageIcon, MessageSquare, 
  Code2, Cpu, Mic, Zap, Sparkles 
} from 'lucide-react';
import { history } from 'umi';

const tools = [
  { 
    name: "ChatGPT", 
    desc: "OpenAI 智能对话", 
    icon: MessageSquare, 
    color: "from-emerald-400 to-teal-500",
    shadow: "shadow-teal-500/30"
  },
  { 
    name: "Midjourney", 
    desc: "AI 绘画创作", 
    icon: ImageIcon, 
    color: "from-blue-500 to-indigo-600",
    shadow: "shadow-indigo-500/30"
  },
  { 
    name: "Claude", 
    desc: "长文本分析助手", 
    icon: Bot, 
    color: "from-orange-400 to-amber-500",
    shadow: "shadow-amber-500/30"
  },
  { 
    name: "Github Copilot", 
    desc: "AI 代码补全", 
    icon: Code2, 
    color: "from-slate-700 to-slate-900",
    shadow: "shadow-slate-500/30"
  },
  { 
    name: "Hugging Face", 
    desc: "开源模型社区", 
    icon: Zap, 
    color: "from-yellow-400 to-orange-500",
    shadow: "shadow-yellow-500/30"
  },
  { 
    name: "Runway", 
    desc: "AI 视频生成", 
    icon: VideoIcon, 
    color: "from-pink-500 to-rose-600",
    shadow: "shadow-pink-500/30"
  },
  { 
    name: "ElevenLabs", 
    desc: "AI 语音合成", 
    icon: Mic, 
    color: "from-cyan-400 to-blue-500",
    shadow: "shadow-cyan-500/30"
  },
  { 
    name: "Notion AI", 
    desc: "笔记写作助手", 
    icon: Sparkles, 
    color: "from-stone-500 to-stone-700",
    shadow: "shadow-stone-500/30"
  },
];

// Helper for video icon since 'Video' conflicts
function VideoIcon(props: any) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/>
    </svg>
  )
}

export const ToolSection = () => {
  return (
    <section className="py-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <span className="w-2 h-8 bg-gradient-to-b from-teal-400 to-blue-500 rounded-full"></span>
          AI 工具箱
        </h2>
        <button 
          onClick={() => history.push('/tools')} 
          className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-sm hover:shadow"
        >
          全部工具 
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tools.map((tool, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5, scale: 1.02 }}
            className={`
              relative overflow-hidden rounded-2xl p-6 cursor-pointer group
              bg-gradient-to-br ${tool.color} 
              ${tool.shadow} hover:shadow-xl transition-all duration-300
            `}
            onClick={() => history.push('/tools')}
          >
            {/* Decorative background circle */}
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
            
            <div className="relative z-10 flex flex-col h-full justify-between min-h-[100px]">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-white mb-3">
                <tool.icon size={20} />
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-white mb-1 tracking-tight">{tool.name}</h3>
                <p className="text-xs text-white/80 font-medium">{tool.desc}</p>
              </div>

              {/* Arrow that appears on hover */}
              <div className="absolute top-4 right-4 text-white/0 group-hover:text-white/100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                <ArrowRight size={18} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
