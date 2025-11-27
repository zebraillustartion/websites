
import React, { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { Rss, Wrench, Telescope, RotateCw, ArrowRight, Zap } from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

// --- Sub-component: Info Flip Card ---
interface InfoFlipCardProps {
  title: string;
  icon: React.ElementType;
  backText: string;
  colorTheme: 'blue' | 'purple' | 'orange';
}

const InfoFlipCard: React.FC<InfoFlipCardProps> = ({ title, icon: Icon, backText, colorTheme }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  // Theme configurations
  const themes = {
    blue: {
      border: 'border-blue-200',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      gradient: 'from-blue-500 to-cyan-500',
      shadow: 'shadow-blue-200'
    },
    purple: {
      border: 'border-purple-200',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      gradient: 'from-purple-500 to-pink-500',
      shadow: 'shadow-purple-200'
    },
    orange: {
      border: 'border-orange-200',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
      gradient: 'from-orange-500 to-amber-500',
      shadow: 'shadow-orange-200'
    }
  };

  const theme = themes[colorTheme];

  return (
    <div 
      className="relative w-full aspect-[4/5] md:aspect-[3/4] cursor-pointer group"
      style={{ perspective: '1000px' }}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative transition-all duration-500"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* FRONT SIDE */}
        <div 
          className={`absolute inset-0 w-full h-full bg-white/70 backdrop-blur-md border ${theme.border} rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center gap-6 p-4`}
          style={{ backfaceVisibility: 'hidden' }}
        >
           {/* Icon Circle */}
           <div className={`p-6 rounded-full ${theme.iconBg} ${theme.iconColor} shadow-inner group-hover:scale-110 transition-transform duration-300`}>
             <Icon size={48} strokeWidth={1.5} />
           </div>
           
           <h3 className="text-2xl md:text-3xl font-black text-gray-800 tracking-tight">{title}</h3>
           
           <div className={`absolute bottom-6 flex items-center gap-1 text-xs font-bold uppercase tracking-widest ${theme.iconColor} opacity-60`}>
              <RotateCw size={12} /> 点击翻转
           </div>
        </div>

        {/* BACK SIDE */}
        <div 
          className={`absolute inset-0 w-full h-full bg-gradient-to-br ${theme.gradient} rounded-3xl shadow-xl flex flex-col items-center justify-center p-6 text-center border-4 border-white/20`}
          style={{ 
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden' 
          }}
        >
           <div className="bg-white/20 p-4 rounded-full mb-4 backdrop-blur-sm">
             <Icon size={32} className="text-white" />
           </div>
           
           <p className="text-white/80 text-sm font-bold uppercase tracking-widest mb-2">Core Question</p>
           
           <h3 className="text-2xl md:text-3xl font-black text-white leading-tight">
             {backText}
           </h3>
        </div>
      </motion.div>
    </div>
  );
};

const AiInformationMatrixSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-8 md:gap-12 px-2 md:px-0 py-8 justify-center min-h-[60vh]"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Intro Text */}
      <motion.div variants={itemVariants} className="text-center space-y-6">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-light text-gray-800 leading-relaxed">
          AI技术更新换代<span className="font-bold text-blue-600">非常迅速</span>，<br className="md:hidden" />
          想要找到最新的模型，体验最新的功能...
        </h2>
        
        <div className="max-w-4xl mx-auto bg-white/40 backdrop-blur-sm border border-white/60 p-6 md:p-8 rounded-2xl shadow-sm">
           <p className="text-lg md:text-2xl text-gray-600 leading-relaxed">
             相比于这里看一下，那里看一下，<span className="italic text-gray-400">迷失在信息的洪流中...</span>
           </p>
           <div className="h-px w-24 bg-gray-300 mx-auto my-4 opacity-50"></div>
           <p className="text-xl md:text-3xl text-gray-800 font-medium">
             建立自己系统的
             <span className="relative inline-block mx-2 px-3 py-1 bg-gray-800 text-white transform -skew-x-12 shadow-lg">
               <span className="relative z-10 not-italic font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-purple-200">信息矩阵</span>
             </span>
             是更有效的方法。
           </p>
        </div>
      </motion.div>

      {/* 2. The Matrix Grid (3 Cards) */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 px-4 md:px-8">
         <InfoFlipCard 
            title="新闻信息" 
            icon={Rss} 
            backText="什么是最新的？" 
            colorTheme="blue" 
         />
         <InfoFlipCard 
            title="实操案例" 
            icon={Wrench} 
            backText="新的怎么用？" 
            colorTheme="purple" 
         />
         <InfoFlipCard 
            title="洞察展望" 
            icon={Telescope} 
            backText="未来期待什么？" 
            colorTheme="orange" 
         />
      </motion.div>

      {/* 3. Footer Conclusion */}
      <motion.div variants={itemVariants} className="text-center mt-4">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 px-6 py-3 rounded-full text-emerald-800 font-bold shadow-sm">
           <Zap size={20} className="fill-emerald-500 text-emerald-600" />
           <span>有了这个‘矩阵’，保证在快速迭代的AI时代 <span className="text-emerald-600 text-lg border-b-2 border-emerald-300">不掉队</span></span>
        </div>
      </motion.div>

    </motion.div>
  );
};

export default AiInformationMatrixSlide;
