
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Sparkles, Zap, Compass, Heart, MessageCircleHeart, UserCheck } from 'lucide-react';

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

const benefits = [
  {
    icon: Sparkles,
    text: "打开创作的边界",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-100"
  },
  {
    icon: Zap,
    text: "提高工作的效率",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100"
  },
  {
    icon: Compass,
    text: "满足很多好奇心",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100"
  },
  {
    icon: UserCheck,
    text: "优化生活 / 自我洞察",
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-100"
  }
];

const ClosingSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-5xl mx-auto flex flex-col gap-8 md:gap-12 px-4 md:px-0 py-10 justify-center min-h-[60vh]"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header */}
      <motion.div variants={itemVariants} className="text-center">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 mb-4">
          开启你的 AI 之旅
        </h2>
        <p className="text-lg md:text-2xl text-gray-600 font-light">
          不仅仅是工具，更是思维的延伸
        </p>
      </motion.div>

      {/* 2. Personal Reflection Grid */}
      <motion.div variants={itemVariants}>
         <p className="text-center text-gray-500 mb-6 text-sm md:text-base uppercase tracking-widest font-bold">
           In 2024: My Personal Experience
         </p>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {benefits.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className={`flex flex-col items-center justify-center p-6 rounded-2xl border ${item.border} ${item.bg} shadow-sm text-center gap-3`}
              >
                 <div className={`p-3 bg-white rounded-full shadow-sm ${item.color}`}>
                   <item.icon size={24} />
                 </div>
                 <span className={`font-bold ${item.color} text-base md:text-lg`}>{item.text}</span>
              </motion.div>
            ))}
         </div>
      </motion.div>

      {/* 3. The Core Message */}
      <motion.div 
        variants={itemVariants}
        className="bg-white/60 backdrop-blur-xl border border-indigo-100 rounded-3xl p-8 md:p-12 shadow-lg relative overflow-hidden"
      >
         {/* Background Decor */}
         <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
         <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pink-100 rounded-full blur-3xl opacity-50"></div>

         <div className="relative z-10 flex flex-col gap-6 text-center">
            <div className="text-4xl text-indigo-200 font-serif leading-none">“</div>
            <p className="text-lg md:text-2xl text-gray-700 leading-relaxed font-medium">
              在这里，我<span className="text-indigo-600 font-bold mx-1">没有保留</span>地把我的经验分享给大家，<br className="hidden md:block" />
              希望大家可以多尝试让 AI 帮助到自己。
            </p>
            <div className="h-px w-20 bg-gray-200 mx-auto"></div>
            <p className="text-base md:text-xl text-gray-600">
              也期待和欢迎大家尝试后，有自己的<span className="text-orange-500 font-bold mx-1">经验</span>和<span className="text-purple-500 font-bold mx-1">洞察</span>，<br className="hidden md:block" />
              来和我们再次分享讨论。
            </p>
            <div className="text-4xl text-indigo-200 font-serif leading-none self-end mt-[-20px]">”</div>
         </div>
      </motion.div>

      {/* 4. Final Thank You */}
      <motion.div variants={itemVariants} className="flex justify-center pt-4">
         <div className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-full shadow-lg hover:scale-105 transition-transform cursor-default">
            <MessageCircleHeart size={20} className="text-pink-400" />
            <span className="font-bold tracking-wide">Thank You For Watching</span>
         </div>
      </motion.div>

    </motion.div>
  );
};

export default ClosingSlide;
