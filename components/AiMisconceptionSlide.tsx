import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Brain, Cpu, AlertCircle, MessageCircle, Lightbulb, X } from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 50 }
  }
};

const AiMisconceptionSlide: React.FC = () => {
  return (
    <motion.div 
      className="w-full flex flex-col gap-6 md:gap-8 px-1 md:px-0 max-w-5xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header Text */}
      <motion.div variants={itemVariants} className="text-center space-y-2">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-800">光是思维转变还不够</h2>
        <p className="text-base md:text-xl text-gray-600">
          大家是不是经常遇到这种情况？
        </p>
      </motion.div>

      {/* Scene: The Frustrating Chat */}
      <motion.div 
        variants={itemVariants}
        className="w-full bg-white/40 border border-white/50 rounded-2xl p-4 md:p-6 shadow-sm max-w-2xl mx-auto"
      >
        <div className="flex flex-col space-y-4">
          {/* User Message */}
          <div className="flex justify-end items-end gap-2">
             <div className="bg-blue-500 text-white px-4 py-2 rounded-2xl rounded-tr-none shadow-md max-w-[80%] text-sm md:text-base">
               给我写几个脚本
             </div>
             <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden flex-shrink-0">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="User" className="w-full h-full" />
             </div>
          </div>

          {/* AI Response (Bad Result) */}
          <div className="flex justify-start items-end gap-2">
             <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center border border-indigo-200 flex-shrink-0">
               <Cpu size={16} className="text-indigo-500" />
             </div>
             <div className="bg-white text-gray-800 border border-red-200 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] relative overflow-hidden group">
                {/* Background warning tint */}
                <div className="absolute inset-0 bg-red-50/50 z-0"></div>
                
                <div className="relative z-10 flex flex-col gap-2">
                   <div className="flex items-center gap-2 text-red-500 text-xs md:text-sm font-bold">
                      <AlertCircle size={16} />
                      <span>结果不理想 / Error</span>
                   </div>
                   <div className="space-y-1 opacity-50 text-xs md:text-sm font-mono">
                      <div className="h-2 w-32 bg-gray-300 rounded"></div>
                      <div className="h-2 w-24 bg-gray-300 rounded"></div>
                      <div className="h-2 w-40 bg-gray-300 rounded"></div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </motion.div>

      {/* The Core Reason: Comparison */}
      <motion.div variants={itemVariants} className="py-2 md:py-4">
        <div className="flex items-center justify-center gap-4 md:gap-12 text-center">
           {/* Human */}
           <div className="flex flex-col items-center gap-2 opacity-60 grayscale">
              <Brain size={48} className="text-gray-600 md:w-16 md:h-16" />
              <span className="text-sm md:text-lg font-medium text-gray-500">人的智能</span>
           </div>

           {/* Not Equal */}
           <div className="flex flex-col items-center justify-center">
              <X size={32} className="text-red-500 md:w-12 md:h-12" strokeWidth={3} />
              <span className="text-xs md:text-sm text-red-500 font-bold mt-1">评估标准不同</span>
           </div>

           {/* AI */}
           <div className="flex flex-col items-center gap-2">
              <div className="relative">
                <Cpu size={48} className="text-indigo-600 md:w-16 md:h-16" />
                <motion.div 
                   className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"
                   animate={{ scale: [1, 1.5, 1] }}
                   transition={{ repeat: Infinity, duration: 1.5 }}
                />
              </div>
              <span className="text-sm md:text-lg font-bold text-indigo-600">AI的智能</span>
           </div>
        </div>
        
        <p className="text-center text-sm md:text-lg text-gray-500 mt-4 md:mt-6 px-4">
          那是因为我们经常会用“人的智能”来评估“AI的智能”。<br className="hidden md:block"/>而AI的智能发展路径和人有很多不同。
        </p>
      </motion.div>

      {/* Conclusion / Insight Card */}
      <motion.div 
        variants={itemVariants}
        className="bg-gradient-to-r from-indigo-50 to-blue-50 border-l-4 border-indigo-500 p-4 md:p-6 rounded-r-xl shadow-sm flex gap-4 items-start"
      >
         <div className="bg-indigo-100 p-2 rounded-full flex-shrink-0 mt-1">
            <Lightbulb size={24} className="text-indigo-600" />
         </div>
         <div>
            <h3 className="text-base md:text-xl font-bold text-indigo-900 mb-1">关键启示</h3>
            <p className="text-sm md:text-lg text-indigo-800/80 leading-relaxed">
              当我们了解了AI是怎么<span className="font-bold underline decoration-indigo-300 underline-offset-2">“变聪明”</span>并具备能<span className="font-bold underline decoration-indigo-300 underline-offset-2">“生成”</span>后，我们就能更清楚它能做什么，不能做什么了。
            </p>
         </div>
      </motion.div>

    </motion.div>
  );
};

export default AiMisconceptionSlide;