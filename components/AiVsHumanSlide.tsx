import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Flame, Map, Layers, ArrowDown, Brain, Sparkles } from 'lucide-react';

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

const AiVsHumanSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-5xl mx-auto flex flex-col gap-6 md:gap-10 px-2 md:px-0 items-center text-center py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Title */}
      <motion.h2
        variants={itemVariants}
        className="text-2xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 pb-2"
      >
        AI与人类能力的差别
      </motion.h2>

      {/* Main Concept */}
      <motion.div variants={itemVariants} className="max-w-4xl space-y-4 bg-white/40 backdrop-blur-sm border border-white/50 p-6 rounded-3xl shadow-sm">
        <p className="text-lg md:text-3xl text-gray-700 font-light leading-relaxed">
          AI学习的方式不是<span className="font-bold text-gray-900 mx-1">理解</span>
          而是
          <span className="relative inline-block mx-2 group">
             <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600 text-2xl md:text-4xl group-hover:scale-110 transition-transform inline-block">猜测</span>
             <svg className="absolute -bottom-1 left-0 w-full h-3 text-orange-400" viewBox="0 0 100 10" preserveAspectRatio="none">
               <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
             </svg>
          </span>
        </p>
        <p className="text-sm md:text-xl text-gray-600 leading-relaxed">
          现在强大的AI是因为数据量足够大，猜的足够准确，<br className="md:hidden"/>所以<span className="italic">看起来</span>是懂了。
        </p>
      </motion.div>

      {/* Highlight Section (Fire Points) */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 w-full max-w-4xl mt-2"
      >
        {/* Card 1: Understanding vs Predicting */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-gradient-to-br from-orange-50 to-white border border-orange-100 rounded-2xl p-6 md:p-8 flex flex-col items-center shadow-sm relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Map size={100} />
          </div>
          
          <div className="bg-orange-100 p-3 rounded-full mb-3 md:mb-4 relative z-10">
             <Brain className="text-orange-600 w-6 h-6 md:w-8 md:h-8" />
          </div>
          <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-1 flex items-center gap-2 relative z-10">
            <Flame size={20} className="text-orange-500 fill-orange-500" /> 不是理解世界
          </h3>
          <p className="text-orange-600 text-base md:text-2xl font-black relative z-10">而是预测世界</p>
        </motion.div>

        {/* Card 2: Creating vs Recombining */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-2xl p-6 md:p-8 flex flex-col items-center shadow-sm relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Layers size={100} />
          </div>

          <div className="bg-purple-100 p-3 rounded-full mb-3 md:mb-4 relative z-10">
             <Sparkles className="text-purple-600 w-6 h-6 md:w-8 md:h-8" />
          </div>
          <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-1 flex items-center gap-2 relative z-10">
            <Flame size={20} className="text-purple-500 fill-purple-500" /> 不是创造
          </h3>
          <p className="text-purple-600 text-base md:text-2xl font-black relative z-10">而是重组现有模式</p>
        </motion.div>
      </motion.div>

      {/* Closing Statement */}
       <motion.div variants={itemVariants} className="mt-4 md:mt-8 relative w-full flex flex-col items-center">
          <div className="mb-2 animate-bounce text-blue-400">
            <ArrowDown size={20} />
          </div>
          {/* Changed from dark gray to Blue Gradient */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 md:px-10 py-3 md:py-4 rounded-full shadow-lg shadow-blue-500/30 border border-blue-400/50">
             <p className="text-sm md:text-xl font-medium tracking-wide">
               一旦理解这一点，我们就可以推导出它的<span className="text-cyan-200 font-bold mx-1 text-lg md:text-2xl underline decoration-cyan-400/50 underline-offset-4">能力边界</span>
             </p>
          </div>
       </motion.div>

    </motion.div>
  );
};

export default AiVsHumanSlide;