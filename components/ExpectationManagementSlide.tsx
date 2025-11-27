
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Sliders, PenTool, Sparkles } from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

// SVG Config for the Donut Chart
const RADIUS = 40;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const ExpectationManagementSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-8 md:gap-12 px-2 md:px-0 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header */}
      <motion.div variants={itemVariants} className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl font-black text-gray-800">
          预期管理：<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">见好就收</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          在反复追问和拆分后，AI还是给不出 100% 完美的结果怎么办？<br/>
          这里有一个 <span className="font-bold text-gray-800">“70/30 原则”</span>，来判断是“继续调”还是“拿来用”。
        </p>
      </motion.div>

      {/* 2. Main Visual Area: Chart + Cards */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 relative">
        
        {/* Left Card: 30% Logic (Purple - Needs Work) */}
        <motion.div 
          variants={itemVariants}
          className="flex-1 w-full md:w-auto bg-white/60 backdrop-blur-md border border-purple-200 rounded-3xl p-6 shadow-sm flex flex-col items-center text-center gap-3 relative overflow-hidden group hover:border-purple-300 transition-colors"
        >
           <div className="absolute top-0 left-0 w-full h-1 bg-purple-400"></div>
           <div className="p-3 bg-purple-100 text-purple-600 rounded-full mb-1">
             <Sliders size={24} />
           </div>
           <h3 className="text-2xl font-black text-purple-600">{'<'} 70% 满意</h3>
           <div className="bg-purple-50 px-4 py-2 rounded-lg border border-purple-100 w-full">
             <p className="font-bold text-purple-800">继续追加限制</p>
             <p className="text-xs text-purple-600/70 mt-1">AI还没理解到位，需要Prompt干预</p>
           </div>
           <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">
             Action: Tune It
           </div>
        </motion.div>

        {/* Center: Animated Pie Chart */}
        <motion.div 
          variants={itemVariants}
          className="relative w-64 h-64 md:w-80 md:h-80 flex-shrink-0"
        >
           {/* Chart Container */}
           <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
              {/* Background Circle */}
              <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="#f3f4f6" strokeWidth="12" />
              
              {/* 70% Segment (Blue - Good) */}
              <motion.circle
                cx="50" cy="50" r={RADIUS} fill="none" stroke="#3b82f6" strokeWidth="12" strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                initial={{ strokeDashoffset: CIRCUMFERENCE }}
                animate={{ strokeDashoffset: CIRCUMFERENCE * (1 - 0.7) }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                className="drop-shadow-md"
              />
              
              {/* 30% Segment (Purple - Needs Work) - Offset to start after 70% */}
              <motion.circle
                 cx="50" cy="50" r={RADIUS} fill="none" stroke="#a855f7" strokeWidth="12" strokeLinecap="round"
                 strokeDasharray={CIRCUMFERENCE}
                 initial={{ strokeDashoffset: CIRCUMFERENCE }}
                 animate={{ strokeDashoffset: CIRCUMFERENCE * (1 - 0.3) }}
                 transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                 style={{ transformOrigin: '50px 50px', transform: 'rotate(252deg)' }} // 360 * 0.7 = 252
                 className="opacity-80"
              />
           </svg>

           {/* Center Text */}
           <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Principle</div>
              <div className="text-4xl md:text-5xl font-black text-gray-800">70<span className="text-gray-300">/</span>30</div>
           </div>
        </motion.div>

        {/* Right Card: 70% Logic (Blue - Take It) */}
        <motion.div 
          variants={itemVariants}
          className="flex-1 w-full md:w-auto bg-white/60 backdrop-blur-md border border-blue-200 rounded-3xl p-6 shadow-sm flex flex-col items-center text-center gap-3 relative overflow-hidden group hover:border-blue-300 transition-colors"
        >
           <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
           <div className="p-3 bg-blue-100 text-blue-600 rounded-full mb-1">
             <PenTool size={24} />
           </div>
           <h3 className="text-2xl font-black text-blue-600">≥ 70% 满意</h3>
           <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-100 w-full">
             <p className="font-bold text-blue-800">开始人工优化</p>
             <p className="text-xs text-blue-600/70 mt-1">已经够好了，别跟AI较劲了</p>
           </div>
           <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">
             Action: Take It
           </div>
        </motion.div>

      </div>

      {/* 3. Bottom Mindset Banner - Light Theme */}
      <motion.div 
        variants={itemVariants}
        className="w-full mt-4"
      >
         <div className="relative bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 text-gray-800 rounded-2xl p-6 md:p-8 overflow-hidden shadow-lg border border-blue-100 flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Animated Glow Line */}
            <motion.div 
               className="absolute top-0 left-0 w-[50%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 pointer-events-none"
               animate={{ x: ['-100%', '200%'] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Left: Title */}
            <div className="flex items-center gap-3 relative z-10">
               <div className="bg-yellow-100 p-2 rounded-lg text-yellow-600 shadow-sm border border-yellow-200">
                 <Sparkles size={24} fill="currentColor" />
               </div>
               <h3 className="text-xl md:text-2xl font-bold tracking-wide text-gray-900">关键心态</h3>
            </div>

            {/* Right: Responsibility Split */}
            <div className="flex-1 flex flex-col md:flex-row items-center justify-center md:justify-end gap-2 md:gap-8 relative z-10 text-center md:text-left">
               
               {/* AI Role (Matched to Purple) */}
               <div className="flex flex-col items-center md:items-end">
                  <span className="text-purple-500 text-xs font-bold uppercase tracking-widest mb-1">Artificial Intelligence</span>
                  <div className="text-lg md:text-2xl font-bold flex items-center gap-2 text-gray-800">
                     AI 负责 “<span className="text-purple-600 underline decoration-purple-300 underline-offset-4 decoration-2">量产初稿</span>”
                  </div>
               </div>

               {/* Divider */}
               <div className="hidden md:block w-px h-12 bg-gray-300"></div>
               <div className="md:hidden w-12 h-px bg-gray-300 my-2"></div>

               {/* Human Role (Matched to Blue) */}
               <div className="flex flex-col items-center md:items-start">
                  <span className="text-blue-500 text-xs font-bold uppercase tracking-widest mb-1">Human Intelligence</span>
                  <div className="text-lg md:text-2xl font-bold flex items-center gap-2 text-gray-800">
                     你 负责 “<span className="text-blue-600 underline decoration-blue-300 underline-offset-4 decoration-2">判断与优化</span>”
                  </div>
               </div>

            </div>

         </div>
      </motion.div>

    </motion.div>
  );
};

export default ExpectationManagementSlide;
