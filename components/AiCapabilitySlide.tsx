
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Database, Brain, Network, ArrowRight, Repeat, Dog, Car, Target, TrendingDown, Activity, Sparkles } from 'lucide-react';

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

// --- New Sub-component: Animated Loss Chart ---
const LossChart: React.FC<{ step: number }> = ({ step }) => {
  return (
    <div className="relative w-full h-24 md:h-32 bg-white rounded-xl border border-gray-200 overflow-hidden flex items-end shadow-sm">
       {/* Grid Background */}
       <div className="absolute inset-0 grid grid-cols-6 grid-rows-2 pointer-events-none">
          {[...Array(12)].map((_,i) => <div key={i} className="border-r border-t border-gray-100"></div>)}
       </div>

       {/* Chart SVG */}
       <svg className="absolute inset-0 w-full h-full p-2" viewBox="0 0 300 60" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lossLineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="40%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>
          
          {/* The Loss Curve: Starts noisy/high (y small), goes to smooth/low (y large) */}
          <motion.path
            d="M0,10 L20,30 L40,15 L60,45 L80,35 L100,50 L130,48 L160,55 L200,58 L250,59 L300,59"
            fill="none"
            stroke="url(#lossLineGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.5 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatDelay: 1 }}
          />
       </svg>

       {/* Animated Scanline/Indicator */}
       <motion.div 
          className="absolute top-0 bottom-0 w-0.5 bg-blue-500/50 shadow-[0_0_10px_rgba(59,130,246,0.8)]"
          animate={{ left: ['0%', '100%'] }}
          transition={{ duration: 3, ease: "linear", repeat: Infinity, repeatDelay: 1 }}
       />

       {/* Floating Value Indicator */}
       <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-mono border border-gray-100 shadow-sm">
          Loss: <motion.span 
             animate={{ 
               color: step < 3 ? '#ef4444' : '#10b981',
             }}
          >
            {step < 3 ? (Math.random() * 0.5 + 0.5).toFixed(4) : "0.0021"}
          </motion.span>
       </div>
    </div>
  );
};

// Simulation for the Training Loop visualization
const TrainingSimulation: React.FC = () => {
  const [step, setStep] = useState(0); // 0: Input, 1: Guess(Car), 2: Loss, 3: Optimization, 4: Guess(Dog)

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 5);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white/60 backdrop-blur-md border border-white/60 rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center h-full min-h-[350px] md:min-h-[450px] shadow-sm">
      <div className="text-sm md:text-base font-bold text-gray-400 uppercase tracking-wider mb-6 self-start flex items-center gap-2">
        <Activity size={20} />
        神经网络训练模拟
      </div>
      
      <div className="flex items-center gap-4 md:gap-8 w-full justify-between px-2 md:px-6">
        {/* INPUT */}
        <div className="flex flex-col items-center gap-3">
          <div className="p-4 md:p-5 bg-blue-100 rounded-2xl border border-blue-200 shadow-md">
            <Dog size={32} className="text-blue-600 md:w-10 md:h-10" />
          </div>
          <span className="text-xs md:text-sm font-bold text-gray-500">输入</span>
        </div>

        {/* NETWORK */}
        <div className="relative flex items-center">
          <motion.div 
            animate={{ 
              scale: step === 3 ? [1, 1.2, 1] : 1,
              color: step === 3 ? '#8b5cf6' : '#9ca3af',
              filter: step === 3 ? 'drop-shadow(0 0 8px rgba(139,92,246,0.5))' : 'none'
            }}
            className="text-gray-300 flex items-center"
          >
            <div className="h-[2px] w-6 md:w-12 bg-gray-300"></div>
            <Network size={40} className="mx-2 md:mx-4" />
            <div className="h-[2px] w-6 md:w-12 bg-gray-300"></div>
          </motion.div>
        </div>

        {/* OUTPUT */}
        <div className="flex flex-col items-center gap-3 relative w-20 md:w-28">
          <AnimatePresence mode='wait'>
             {step < 3 ? (
               <motion.div 
                 key="wrong"
                 initial={{ opacity: 0, scale: 0.8 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.8 }}
                 className="flex flex-col items-center"
               >
                 <div className="p-4 md:p-5 bg-red-100 rounded-2xl border border-red-200 shadow-md">
                   <Car size={32} className="text-red-500 md:w-10 md:h-10" />
                 </div>
                 <span className="text-xs md:text-sm font-bold text-red-500 mt-2">猜测:汽车</span>
               </motion.div>
             ) : (
               <motion.div 
                 key="correct"
                 initial={{ opacity: 0, scale: 0.8 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.8 }}
                 className="flex flex-col items-center"
               >
                 <div className="p-4 md:p-5 bg-green-100 rounded-2xl border border-green-200 shadow-md">
                   <Dog size={32} className="text-green-600 md:w-10 md:h-10" />
                 </div>
                 <span className="text-xs md:text-sm font-bold text-green-600 mt-2">猜测:狗</span>
               </motion.div>
             )}
          </AnimatePresence>
        </div>
      </div>

      {/* LOSS CHART VISUALIZATION */}
      <div className="mt-6 md:mt-10 w-full">
         <div className="flex justify-between items-center mb-2">
           <span className="text-xs text-gray-500 font-mono uppercase font-bold">Loss Convergence</span>
         </div>
         <LossChart step={step} />
      </div>
    </div>
  );
};

const AiCapabilitySlide: React.FC = () => {
  return (
    <motion.div 
      className="w-full max-w-7xl mx-auto flex flex-col gap-6 md:gap-10 px-2 md:px-0 py-8 md:py-12"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* NEW: Main Slide Title */}
      <motion.div variants={itemVariants} className="text-center mb-4 md:mb-8">
        <h2 className="text-3xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
          AI是如何“拥有能力”的
        </h2>
      </motion.div>

      {/* 1. Evolution: ML */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-4 md:gap-8 items-start md:items-center bg-white/40 border border-white/50 p-6 rounded-3xl shadow-sm">
        <div className="p-3 md:p-4 bg-blue-50 rounded-2xl flex-shrink-0">
          <Database className="text-blue-600 w-8 h-8 md:w-12 md:h-12" />
        </div>
        <div className="space-y-2">
          <p className="text-lg md:text-2xl text-gray-800 leading-relaxed font-medium">
            从追求自动化开始，催生了
            <span className="font-black text-blue-600 mx-2 text-xl md:text-3xl">机器学习</span>
            ：给计算机海量数据，让它学习规律并预测。
          </p>
          <p className="text-sm md:text-lg text-gray-500">但在早期，这仅限于简单的判断和分类任务。</p>
        </div>
      </motion.div>

      {/* 2. Evolution: Deep Learning */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-4 md:gap-8 items-start md:items-center bg-gradient-to-r from-indigo-50/80 to-purple-50/80 border border-indigo-100 p-6 rounded-3xl shadow-md">
        <div className="p-3 md:p-4 bg-indigo-100 rounded-2xl flex-shrink-0">
          <Brain className="text-indigo-600 w-8 h-8 md:w-12 md:h-12" />
        </div>
        <div>
          <p className="text-lg md:text-2xl text-gray-900 leading-relaxed font-medium">
            随着计算机能力提升，发展出了
            <span className="font-black text-indigo-600 mx-2 text-xl md:text-3xl">深度学习</span>
            ，利用
            <span className="font-black text-purple-600 mx-2 text-xl md:text-3xl">神经网络 (Neural Network)</span>
            技术，巨幅增强了学习规律的能力。
          </p>
        </div>
      </motion.div>

      {/* 3. The Mechanism: Neural Network Explained */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 flex-1 min-h-0 mt-2">
        
        {/* Left: Explanation Text */}
        <div className="flex flex-col justify-center space-y-6 p-4">
           <h3 className="text-xl md:text-3xl font-bold text-gray-800 flex items-center gap-3">
             <Target size={28} className="text-orange-500" />
             本质原理
           </h3>
           <p className="text-base md:text-xl text-gray-700 leading-relaxed">
             神经网络本质上是<span className="font-bold text-gray-900 text-lg md:text-2xl">处理更大量数据</span>和<span className="font-bold text-gray-900 text-lg md:text-2xl">更多层</span>的自动化学习。
           </p>
           <div className="space-y-4">
             <div className="flex items-start gap-3 text-base md:text-lg text-gray-600">
               <div className="mt-1.5 min-w-[20px]"><Repeat size={20} className="text-gray-400"/></div>
               <p>计算 "猜测" 与 "正确答案" 的差距，这个差距称为 <span className="font-mono font-bold text-red-500 bg-red-50 px-1 rounded">Loss (损失值)</span>。</p>
             </div>
             <div className="flex items-start gap-3 text-base md:text-lg text-gray-600">
               <div className="mt-1.5 min-w-[20px]"><TrendingDown size={20} className="text-gray-400"/></div>
               <p>通过算力重复成千上万次，直到 Loss 变为 0，最终学会所有规律。</p>
             </div>
             {/* New Added Section for Generative AI connection */}
             <motion.div 
                className="flex items-start gap-3 text-base md:text-lg text-gray-800 bg-white/80 p-5 rounded-2xl border border-purple-200 shadow-lg mt-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
             >
               <div className="mt-1 min-w-[20px]"><Sparkles size={24} className="text-purple-500"/></div>
               <p className="leading-relaxed font-medium">
                 当它把这个‘猜测-修正’的过程重复了上亿次，它就不仅能<span className="font-bold text-blue-600 mx-1 text-xl">‘识别’</span>狗，还能反过来利用这些规律<span className="font-bold text-purple-600 mx-1 text-xl">‘生成’</span>狗。这就是我们现在看到的<span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500 text-xl md:text-2xl">生成式AI</span>。
               </p>
             </motion.div>
           </div>
        </div>

        {/* Right: Visual Simulation */}
        <div className="h-full">
          <TrainingSimulation />
        </div>

      </motion.div>
    </motion.div>
  );
};

export default AiCapabilitySlide;
