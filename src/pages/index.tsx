import React from 'react';
import { history } from 'umi';
import { 
  ArrowRight, BookOpen, FileText, Code, Camera, Video, Wrench, ArrowUpRight, 
  Cpu, Layers, Zap, Image as ImageIcon, Monitor, Terminal
} from 'lucide-react';
import { FeatureCard } from '@/components/cards/FeatureCard';
import { BlogSection } from '@/components/sections/BlogSection';
import { TutorialSection } from '@/components/sections/TutorialSection';
import { PhotoSection } from '@/components/sections/PhotoSection';
import { ToolSection } from '@/components/sections/ToolSection';
import { VlogSection } from '@/components/sections/VlogSection';

export default function HomePage() {
  
  return (
    <div className="pb-20 pt-8 max-w-full mx-auto space-y-12">
      
      {/* --- Part 1: Windows Style Navigation Grid (Metro/Fluent) --- */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[180px]">
        
        {/* 1. Blog (2x2) - Category Hub Style */}
        <FeatureCard 
          onClick={() => history.push('/blog')}
          className="col-span-2 row-span-2 bg-[#1a1a1a] dark:bg-[#111] p-6 overflow-hidden group border-0 flex flex-col justify-between"
        >
          {/* Background Gradient */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

          {/* Header Area */}
          <div className="relative z-10 mb-4">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-bold text-white mb-1">博客文章</h2>
                <p className="text-slate-400 text-sm">探索技术与思维的边界</p>
              </div>
              <div className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors cursor-pointer">
                <ArrowRight className="text-white" size={20} />
              </div>
            </div>
          </div>

          {/* Categories Grid (Interactive) */}
          <div className="relative z-10 grid grid-cols-2 gap-3 h-full max-h-[220px]">
            
            {/* Category 1: Frontend */}
            <div 
              onClick={(e) => { e.stopPropagation(); history.push('/blog?cat=frontend'); }}
              className="bg-white/5 hover:bg-indigo-500/20 border border-white/5 hover:border-indigo-500/30 rounded-xl p-4 flex flex-col justify-between transition-all duration-300 cursor-pointer group/cat"
            >
              <Code className="text-indigo-400 group-hover/cat:scale-110 transition-transform" size={24} />
              <div>
                <span className="text-white font-medium block">前端技术</span>
                <span className="text-xs text-slate-500 group-hover/cat:text-indigo-300 transition-colors">24 Posts</span>
              </div>
            </div>

            {/* Category 2: Backend */}
            <div 
              onClick={(e) => { e.stopPropagation(); history.push('/blog?cat=backend'); }}
              className="bg-white/5 hover:bg-emerald-500/20 border border-white/5 hover:border-emerald-500/30 rounded-xl p-4 flex flex-col justify-between transition-all duration-300 cursor-pointer group/cat"
            >
              <Cpu className="text-emerald-400 group-hover/cat:scale-110 transition-transform" size={24} />
              <div>
                <span className="text-white font-medium block">后端架构</span>
                <span className="text-xs text-slate-500 group-hover/cat:text-emerald-300 transition-colors">18 Posts</span>
              </div>
            </div>

            {/* Category 3: AI */}
            <div 
              onClick={(e) => { e.stopPropagation(); history.push('/blog?cat=ai'); }}
              className="bg-white/5 hover:bg-violet-500/20 border border-white/5 hover:border-violet-500/30 rounded-xl p-4 flex flex-col justify-between transition-all duration-300 cursor-pointer group/cat"
            >
              <Zap className="text-violet-400 group-hover/cat:scale-110 transition-transform" size={24} />
              <div>
                <span className="text-white font-medium block">AI 探索</span>
                <span className="text-xs text-slate-500 group-hover/cat:text-violet-300 transition-colors">12 Posts</span>
              </div>
            </div>

            {/* Category 4: Life */}
            <div 
              onClick={(e) => { e.stopPropagation(); history.push('/blog?cat=life'); }}
              className="bg-white/5 hover:bg-orange-500/20 border border-white/5 hover:border-orange-500/30 rounded-xl p-4 flex flex-col justify-between transition-all duration-300 cursor-pointer group/cat"
            >
              <BookOpen className="text-orange-400 group-hover/cat:scale-110 transition-transform" size={24} />
              <div>
                <span className="text-white font-medium block">生活随笔</span>
                <span className="text-xs text-slate-500 group-hover/cat:text-orange-300 transition-colors">8 Posts</span>
              </div>
            </div>

          </div>
        </FeatureCard>

        {/* 2. Photos (2x2) - The "Gallery" Tile */}
        <FeatureCard 
          onClick={() => history.push('/photos')}
          className="col-span-2 row-span-2 bg-[#2b2b2b] border-0 p-0 overflow-hidden group rounded-xl"
        >
          <img 
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop" 
            alt="Photography" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          
          <div className="absolute bottom-0 left-0 w-full p-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <Camera size={20} />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider opacity-80">Gallery</span>
            </div>
            <h2 className="text-3xl font-bold">光影记录</h2>
          </div>
        </FeatureCard>

        {/* 3. Docs (2x1) - The "Word" Tile */}
        <FeatureCard 
          onClick={() => history.push('/docs')}
          className="col-span-2 bg-[#2B579A] dark:bg-[#1f4075] border-0 p-0 overflow-hidden group hover:scale-[1.01] transition-transform rounded-xl"
        >
          <div className="absolute right-0 top-0 h-full w-1/2 bg-white/5 skew-x-12 translate-x-12" />
          
          <div className="relative h-full flex flex-col justify-between p-6 text-white">
            <div className="flex justify-between items-start">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <BookOpen size={20} />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold mb-1">文档教程</h2>
              <p className="text-sm opacity-80">Knowledge Base & Guides</p>
            </div>
          </div>
        </FeatureCard>

        {/* 4. Tools (1x1) - The "Excel/Utility" Tile */}
        <FeatureCard 
          onClick={() => history.push('/tools')}
          className="col-span-1 bg-[#107C41] dark:bg-[#0c5c30] border-0 p-0 overflow-hidden group hover:scale-[1.02] transition-transform rounded-xl"
        >
          <div className="relative h-full flex flex-col justify-between p-5 text-white">
            <div className="bg-white/20 w-fit p-2 rounded-lg backdrop-blur-sm">
               <Terminal size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold">网页工具</h3>
              <p className="text-xs opacity-75 mt-1">DevTools</p>
            </div>
          </div>
        </FeatureCard>

        {/* 5. Videos (1x1) - The "Media" Tile */}
        <FeatureCard 
          onClick={() => history.push('/videos')}
          className="col-span-1 bg-[#C43E1C] dark:bg-[#962f15] border-0 p-0 overflow-hidden group hover:scale-[1.02] transition-transform rounded-xl"
        >
           <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             <div className="bg-white/20 p-3 rounded-full backdrop-blur-md">
               <Video size={24} className="text-white ml-1" />
             </div>
           </div>
           
           <div className="relative h-full flex flex-col justify-between p-5 text-white group-hover:opacity-40 transition-opacity">
            <div className="bg-white/20 w-fit p-2 rounded-lg backdrop-blur-sm">
               <Video size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold">视频教程</h3>
              <p className="text-xs opacity-75 mt-1">Watch</p>
            </div>
          </div>
        </FeatureCard>

      </section>

      {/* --- Part 2: Content Feed --- */}
      
      {/* Divider */}
      <div className="w-full h-px bg-slate-200 dark:bg-white/5" />

      <ToolSection />

      <TutorialSection />
      
      <BlogSection />

      <PhotoSection />

      <VlogSection />

    </div>
  );
}
