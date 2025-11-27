import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Hammer, Repeat, Clock, Target, Compass, CheckCircle, ArrowRight, ArrowDown, User, Smile, Bot } from 'lucide-react';

// --- Sub-component: Flip Card ---
interface FlipCardProps {
  frontText: string;
  backText: string;
  variant?: 'human' | 'ai';
}

const FlipCard: React.FC<FlipCardProps> = ({ frontText, backText, variant = 'human' }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const isAI = variant === 'ai';
  
  // Config based on variant
  // Human: Fresh Cyan/Sky Blue
  // AI: Tech Purple/Indigo
  const gradientClass = isAI 
    ? "from-purple-500 to-indigo-600" 
    : "from-cyan-400 to-sky-500";
    
  const Icon = isAI ? Bot : Smile;

  return (
    <div 
      className="relative w-full aspect-[3/4] md:aspect-[4/5] cursor-pointer group"
      style={{ perspective: '1000px' }} // Enforce perspective
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative transition-all duration-500"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* FRONT */}
        <div 
          className="absolute inset-0 w-full h-full bg-white/70 backdrop-blur-md border border-white/60 rounded-2xl shadow-sm flex flex-col items-center justify-center hover:shadow-md transition-shadow"
          style={{ backfaceVisibility: 'hidden' }}
        >
           <span className="text-xs md:text-sm text-gray-400 uppercase tracking-widest mb-2">任务属性</span>
           <h3 className="text-xl md:text-3xl font-bold text-gray-800">{frontText}</h3>
           <div className="absolute bottom-4 text-xs text-blue-400 opacity-60 font-medium">
             点击翻转
           </div>
        </div>

        {/* BACK */}
        <div 
          className={`absolute inset-0 w-full h-full bg-gradient-to-br ${gradientClass} rounded-2xl shadow-lg flex flex-col items-center justify-center text-white`}
          style={{ 
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden' 
          }}
        >
           <div className="p-3 bg-white/20 rounded-full mb-3 backdrop-blur-sm">
             <Icon size={32} className="text-white" />
           </div>
           <span className="text-xs md:text-sm text-white/80 uppercase tracking-widest mb-1">执行者</span>
           <h3 className="text-xl md:text-3xl font-bold">{backText}</h3>
        </div>
      </motion.div>
    </div>
  );
};

// --- Main Component ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

const MindsetShiftSlide: React.FC = () => {
  return (
    <motion.div 
      className="w-full flex flex-col space-y-6 md:space-y-8 px-1 md:px-0"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <div className="text-center space-y-2 md:space-y-4">
        <motion.h2 
          variants={itemVariants} 
          className="text-3xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-orange-500 pb-2"
        >
          思维转变
        </motion.h2>
        <motion.p variants={itemVariants} className="text-base md:text-2xl text-gray-500 font-medium">
          由 <span className="text-gray-600 font-bold">执行思维</span> 转变为 <span className="text-blue-600 font-bold">方向制定思维</span>
        </motion.p>
      </div>

      {/* Comparison Section */}
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-stretch justify-center relative">
        
        {/* Left: Execution Mindset */}
        <motion.div 
          variants={itemVariants} 
          className="flex-1 bg-gray-100/60 border border-gray-200 rounded-2xl p-4 md:p-8 flex flex-col items-center space-y-4 shadow-inner"
        >
          <h3 className="text-lg md:text-2xl font-bold text-gray-500 mb-2">执行思维</h3>
          <div className="w-full space-y-3">
            <div className="flex items-center gap-3 text-gray-400">
              <div className="p-2 bg-gray-200/50 rounded-lg"><Hammer size={18} /></div>
              <span className="text-sm md:text-lg font-medium">具体制作</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <div className="p-2 bg-gray-200/50 rounded-lg"><Repeat size={18} /></div>
              <span className="text-sm md:text-lg font-medium">重复劳动</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <div className="p-2 bg-gray-200/50 rounded-lg"><Clock size={18} /></div>
              <span className="text-sm md:text-lg font-medium">耗费大量时间</span>
            </div>
          </div>
        </motion.div>

        {/* Arrow Connector */}
        <motion.div 
          variants={itemVariants}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-md text-blue-500 border border-blue-100"
        >
          <ArrowRight size={20} className="animate-pulse" />
        </motion.div>
        {/* Mobile Arrow */}
         <motion.div 
          variants={itemVariants}
          className="flex md:hidden items-center justify-center py-0 text-blue-400"
        >
          <ArrowDown size={20} className="animate-bounce" />
        </motion.div>

        {/* Right: Direction Mindset */}
        <motion.div 
          variants={itemVariants} 
          className="flex-1 bg-white/50 border border-blue-200 rounded-2xl p-4 md:p-8 flex flex-col items-center space-y-4 shadow-lg shadow-blue-100/50"
        >
          <h3 className="text-lg md:text-2xl font-bold text-blue-600 mb-2">方向制定思维</h3>
          <div className="w-full space-y-3">
            <div className="flex items-center gap-3 text-blue-800">
              <div className="p-2 bg-blue-100 rounded-lg"><Target size={18} className="text-blue-600" /></div>
              <span className="text-sm md:text-lg font-medium">分析目的</span>
            </div>
            <div className="flex items-center gap-3 text-blue-800">
              <div className="p-2 bg-purple-100 rounded-lg"><Compass size={18} className="text-purple-600" /></div>
              <span className="text-sm md:text-lg font-medium">确定方向</span>
            </div>
            <div className="flex items-center gap-3 text-blue-800">
              <div className="p-2 bg-emerald-100 rounded-lg"><CheckCircle size={18} className="text-emerald-600" /></div>
              <span className="text-sm md:text-lg font-medium">验收调整</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Section: Work Style Change */}
      <motion.div variants={itemVariants} className="space-y-6 pt-4 w-full">
        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-12 md:w-24 bg-gradient-to-r from-transparent to-gray-300"></div>
          <h3 className="text-lg md:text-2xl font-bold text-gray-700 whitespace-nowrap">工作方式改变</h3>
          <div className="h-px w-12 md:w-24 bg-gradient-to-l from-transparent to-gray-300"></div>
        </div>

        <div className="grid grid-cols-3 gap-3 md:gap-8 px-2 md:px-12">
           {/* Card 1: Background -> Human */}
           <FlipCard frontText="背景" backText="人类" variant="human" />
           
           {/* Card 2: Execution -> AI */}
           <FlipCard frontText="执行" backText="AI" variant="ai" />
           
           {/* Card 3: Goal -> Human */}
           <FlipCard frontText="目标" backText="人类" variant="human" />
        </div>
      </motion.div>

    </motion.div>
  );
};

export default MindsetShiftSlide;