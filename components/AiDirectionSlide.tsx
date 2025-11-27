
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Search, Target, ListTree, ClipboardCheck, Lightbulb } from 'lucide-react';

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
    title: "洞察需求",
    en: "Insight",
    icon: Search,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200"
  },
  {
    title: "定义产品",
    en: "Define",
    icon: Target,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200"
  },
  {
    title: "拆分任务",
    en: "Breakdown",
    icon: ListTree,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-200"
  },
  {
    title: "验收成果",
    en: "Acceptance",
    icon: ClipboardCheck,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200"
  }
];

const AiDirectionSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-8 md:gap-12 px-4 md:px-0 py-8 justify-center min-h-[60vh]"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header */}
      <motion.div variants={itemVariants} className="text-center space-y-3">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
          找到 AI 赋能的方向
        </h2>
        <div className="inline-block bg-gray-100 px-4 py-2 rounded-full border border-gray-200 mt-2">
          <p className="text-lg md:text-2xl text-gray-600 font-medium flex items-center gap-2">
            <span className="text-2xl">🧠</span> 像个<span className="text-blue-600 font-bold">产品经理</span>一样思考
          </p>
        </div>
      </motion.div>

      {/* 2. The 4 Cards Grid */}
      <motion.div 
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8"
      >
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -5, scale: 1.01 }}
            className={`bg-white/60 backdrop-blur-xl border ${card.border} rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg transition-all duration-300 flex items-center gap-6 group`}
          >
            {/* Icon Box */}
            <div className={`p-5 rounded-2xl ${card.bg} ${card.color} shadow-inner group-hover:scale-110 transition-transform duration-300`}>
              <card.icon size={36} strokeWidth={1.5} />
            </div>

            {/* Text Content */}
            <div className="flex flex-col">
              <span className={`text-xs font-bold uppercase tracking-widest opacity-60 ${card.color} mb-1`}>
                Step {idx + 1}
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-gray-800">
                {card.title}
              </h3>
              <p className="text-sm text-gray-400 font-medium mt-1">
                {card.en}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* 3. Insight Footer */}
      <motion.div 
        variants={itemVariants}
        className="mt-4 md:mt-8 bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-2xl p-6 md:p-10 shadow-sm text-center relative overflow-hidden"
      >
        {/* Decorative Lightbulb */}
        <div className="absolute top-0 right-0 p-6 opacity-[0.03] rotate-12">
           <Lightbulb size={120} />
        </div>

        <p className="text-lg md:text-2xl lg:text-3xl text-gray-600 leading-relaxed font-light relative z-10">
          随着未来 AI 技术持续迭代进化，<br className="md:hidden" />
          <span className="font-medium text-gray-800">“怎么解决问题”</span> 变得更加简单，<br className="hidden md:block" />
          反而考验我们的是拥有
          <br className="md:hidden" />
          <span className="relative inline-block mx-2 mt-2 md:mt-0">
            <span className="relative z-10 font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600 text-2xl md:text-4xl lg:text-5xl px-2">
              “发现问题的能力”
            </span>
            <span className="absolute bottom-1 left-0 w-full h-3 md:h-4 bg-orange-100 -z-0 transform -skew-x-12 rounded-sm"></span>
          </span>
        </p>
      </motion.div>

    </motion.div>
  );
};

export default AiDirectionSlide;
