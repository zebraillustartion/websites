
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Layers, User, ArrowRight, Sparkles } from 'lucide-react';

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

const AiInnovationSummarySlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-8 md:gap-12 px-4 md:px-0 py-8 justify-center min-h-[60vh]"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. The Core Truths (Equal Emphasis) */}
      <motion.div variants={itemVariants} className="text-center space-y-6 md:space-y-10 mb-4">
        
        {/* Statement 1 */}
        <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-700 leading-relaxed">
         <span className="text-gray-900">不要指望</span> AI给你
          <span className="whitespace-nowrap">
            <span className="text-red-600 mx-2 border-b-2 md:border-b-4 border-red-100 px-1">‘能直接用’</span>
            的创意。
          </span>
        </h2>

        {/* Statement 2 */}
        <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-700 leading-relaxed">
          AI没有“真创新”，它本质上只是
          <br className="hidden md:block" />
          基于海量数据的
          <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mx-2">
            “模式拼合”
          </span>。
        </h2>

      </motion.div>

      {/* 2. The Methodology (Positive Flow) */}
      <motion.div 
        variants={itemVariants}
        className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-3xl p-6 md:p-10 shadow-lg relative overflow-hidden"
      >
         {/* Background Decoration */}
         <div className="absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-3xl opacity-60"></div>

         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
            
            {/* Step 1: AI's Job */}
            <div className="flex-1 flex flex-col items-center text-center gap-3">
               <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shadow-sm border border-blue-100">
                  <Layers size={32} />
               </div>
               <h3 className="font-bold text-gray-800 text-lg">站在前人肩膀上</h3>
               <p className="text-sm text-gray-500 leading-snug">
                 生成 <span className="font-bold text-blue-600">10个</span> 不同方案<br/>
                 <span className="text-xs opacity-70">(海量试错)</span>
               </p>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex text-gray-300">
               <ArrowRight size={32} />
            </div>
            <div className="md:hidden text-gray-300 rotate-90">
               <ArrowRight size={24} />
            </div>

            {/* Step 2: Human's Job */}
            <div className="flex-1 flex flex-col items-center text-center gap-3">
               <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 shadow-sm border border-purple-100">
                  <User size={32} />
               </div>
               <h3 className="font-bold text-gray-800 text-lg">人类的意图</h3>
               <p className="text-sm text-gray-500 leading-snug">
                 挑选 · 优化 · 碰撞<br/>
                 <span className="text-xs opacity-70">(注入灵魂)</span>
               </p>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex text-gray-300">
               <ArrowRight size={32} />
            </div>
            <div className="md:hidden text-gray-300 rotate-90">
               <ArrowRight size={24} />
            </div>

            {/* Step 3: Result */}
            <div className="flex-1 flex flex-col items-center text-center gap-3">
               <div className="relative w-20 h-20 bg-gradient-to-br from-orange-400 to-pink-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-200 transform hover:scale-110 transition-transform duration-500 group">
                  <Sparkles size={40} />
                  <div className="absolute -top-2 -right-2 bg-white text-orange-500 rounded-full p-1 shadow-sm border border-orange-100 font-black text-xs w-6 h-6 flex items-center justify-center group-hover:scale-125 transition-transform">
                    +1
                  </div>
               </div>
               <h3 className="font-black text-gray-900 text-xl">真创新</h3>
               <p className="text-sm text-gray-500 leading-snug">
                 做出了<span className="font-bold text-orange-500">“+1”</span>的新东西<br/>
                 <span className="text-xs opacity-70">(迭代进化)</span>
               </p>
            </div>

         </div>
      </motion.div>

    </motion.div>
  );
};

export default AiInnovationSummarySlide;
