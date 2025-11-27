import React from 'react';
import { motion, Variants } from 'framer-motion';
import { MessageSquareText, Sparkles, Bot } from 'lucide-react';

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

const cards = [
  {
    title: "LLM",
    subtitle: "大型语言模型",
    icon: MessageSquareText,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    title: "AIGC",
    subtitle: "AI生成内容",
    icon: Sparkles,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    title: "Agent",
    subtitle: "智能体",
    icon: Bot,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    gradient: "from-emerald-500 to-teal-500"
  }
];

const AiCapabilityMapSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-6 md:gap-12 px-2 md:px-0 justify-center py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header Section */}
      <div className="text-center space-y-4 md:space-y-8">
        <motion.h2
          variants={itemVariants}
          className="text-3xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
        >
          AI的能力地图
        </motion.h2>

        <motion.div variants={itemVariants} className="max-w-4xl mx-auto space-y-4 text-gray-700 text-base md:text-xl leading-relaxed">
          <p>
            我们经常在网上听到各种“热词”：LLM、AIGC、RAG、Agent…… <br className="hidden md:block"/>
            听着很专业，但到底是什么？
          </p>
          
          <p className="bg-white/40 backdrop-blur-sm p-4 rounded-2xl border border-white/50 shadow-sm inline-block">
            理解它们一点也不难。它们不光是可以帮我们装的很专业的‘专业术语’，<br className="md:hidden"/>
            它们也是
            <span className="font-black text-white bg-indigo-500 px-2 py-0.5 mx-1 rounded-md shadow-sm inline-block transform -skew-x-6">AI核心能力</span>
            的“代号”。
          </p>
          
          <p>
            搞懂它们，我们就能立刻知道一个新AI工具的“能力边界”，<br className="hidden md:block"/>
            判断
            <span className="font-bold text-orange-600 border-b-4 border-orange-200 mx-1 px-1">什么工具</span>
            适合
            <span className="font-bold text-orange-600 border-b-4 border-orange-200 mx-1 px-1">什么任务</span>。
          </p>

          <p className="text-gray-500 text-sm md:text-lg italic pt-2">
            “快速组建自己的‘AI特遣队’，知道什么任务该派谁上阵。”
          </p>
        </motion.div>
      </div>

      {/* Cards Section */}
      <motion.div 
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mt-2 px-4 md:px-0"
      >
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -8, scale: 1.02 }}
            className={`relative overflow-hidden bg-white/70 backdrop-blur-xl border ${card.border} rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-default`}
          >
            {/* Decorative Watermark */}
            <card.icon 
              className={`absolute -right-8 -bottom-8 w-40 h-40 opacity-[0.03] ${card.color} transform rotate-12 group-hover:rotate-0 group-hover:scale-110 transition-all duration-700`} 
            />

            <div className="relative z-10 flex flex-col items-center text-center gap-4">
               {/* Animated Icon Container */}
               <div className={`relative p-5 rounded-2xl ${card.bg} ${card.color} shadow-inner mb-2 group-hover:bg-gradient-to-br ${card.gradient} group-hover:text-white transition-all duration-500`}>
                 <card.icon size={40} strokeWidth={1.5} className="relative z-10" />
                 <motion.div 
                   className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-2xl"
                   animate={{ scale: [1, 1.2, 1] }}
                   transition={{ repeat: Infinity, duration: 2 }}
                 />
               </div>
               
               <div>
                 <h3 className="text-2xl md:text-3xl font-black text-gray-800 tracking-tight mb-1">{card.title}</h3>
                 <p className={`text-sm md:text-base font-bold uppercase tracking-widest ${card.color} opacity-80`}>{card.subtitle}</p>
               </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default AiCapabilityMapSlide;