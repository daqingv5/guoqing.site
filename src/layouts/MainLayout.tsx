import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, history, Link } from 'umi';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Github, Twitter } from 'lucide-react';

export default function Layout() {
  const location = useLocation();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else {
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(systemPrefersDark ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', systemPrefersDark);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const navLinks = [
    { path: '/blog', label: '博客' },
    { path: '/projects', label: '项目' },
    { path: '/photos', label: '摄影' },
    { path: '/docs', label: '文档' },
    { path: '/videos', label: '视频' },
    { path: '/tools', label: '工具' },
  ];

  return (
    <div className="min-h-screen relative overflow-x-hidden font-sans transition-colors duration-500 text-slate-800 dark:text-slate-200 selection:bg-indigo-500/30">
      
      {/* --- Global Background (Clean & Modern) --- */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-slate-50 dark:bg-[#050505] transition-colors duration-500">
          {/* Subtle Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
          
          {/* Top Center Glow/Spotlight */}
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-indigo-500 opacity-20 blur-[100px] dark:opacity-30"></div>
      </div>

      {/* Header with Navigation */}
      <header className="fixed top-0 inset-x-0 z-50 h-16 px-6 flex items-center justify-between bg-white/70 dark:bg-[#050505]/70 backdrop-blur-md border-b border-slate-200/50 dark:border-white/5 transition-colors duration-500">
        
        {/* Left: Logo / Brand */}
        <div 
          className="flex items-center gap-2 font-bold text-xl cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => history.push('/')}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white">
            <span className="font-mono text-sm">G</span>
          </div>
          <span className="tracking-tight hidden sm:inline">Guoqing.Site</span>
        </div>

        {/* Center: Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname.startsWith(link.path);
            return (
              <Link 
                key={link.path} 
                to={link.path}
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
                  isActive 
                    ? 'text-slate-900 dark:text-white' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.span 
                    layoutId="header-nav"
                    className="absolute inset-0 bg-slate-200/50 dark:bg-white/10 rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 transition-colors"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      {/* Page Content */}
      <div className="pt-24 px-4 sm:px-6 lg:px-8 pb-20 max-w-[1440px] mx-auto min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
}
