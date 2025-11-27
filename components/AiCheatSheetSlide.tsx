
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { HelpCircle, AlertCircle, Map, Lightbulb, Search, ShieldCheck, ListTodo, Sparkles } from 'lucide-react';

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

const scenarios = [
  {
    title: "当你‘不知道’时",
    action: "问 AI！",
    desc: "让它给你解释（比如MCP是什么），反复追问，在5分钟内快速搞懂一个新知识。",
    icon: HelpCircle,
    subIcon: Search,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    gradient: "from-blue-50 to-white"
  },
  {
    title: "当你‘不确定’时",
    action: "让 AI 帮你“检查”！",
    desc: "让它反思、反问、反馈（比如“帮我检查这段话有没有逻辑漏洞”）。",
    icon: AlertCircle,
    subIcon: ShieldCheck,
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    gradient: "from-orange-50 to-white"
  },
  {
    title: "当你‘不会做’时",
    action: "让 AI 给你“方案”！",
    desc: "你（人类）来“实行”和“检查可行性”（比如“帮我制定一个30天学习PS的计划”）。",
    icon: Map,
    subIcon: ListTodo,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    gradient: "from-emerald-50 to-white"
  },
  {
    title: "当你‘没思路’时",
    action: "让 AI 帮你“脑力风暴”！",
    desc: "给足背景和目的，让它给你10个（哪怕9个是垃圾）的起点。",
    icon: Lightbulb,
    subIcon: Sparkles,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    gradient: "from-purple-50 to-white"
  }
];

const AiCheatSheetSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-8 md:gap-12 px-2 md:px-0 py-8 justify-center min-h-[60vh]"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header */}
      <motion.div variants={itemVariants} className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
          AI 使用速查表
        </h2>
        <p className="text-lg md:text-xl text-gray-600 font-medium">
          遇到卡点？试试这四招
        </p>
      </motion.div>

      {/* 2. The 2x2 Grid */}
      <motion.div 
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8"
      >
        {scenarios.map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -5, scale: 1.01 }}
            className={`bg-gradient-to-br ${item.gradient} border ${item.border} rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden group`}
          >
            {/* Background Icon Decoration */}
            <div className={`absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity transform rotate-12 group-hover:rotate-0 duration-500`}>
               <item.icon size={120} className={item.color} />
            </div>

            <div className="relative z-10 flex flex-col h-full">
               {/* Header: Title & Action */}
               <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-2xl ${item.bg} ${item.color} shadow-sm group-hover:scale-110 transition-transform`}>
                     <item.icon size={28} strokeWidth={2.5} />
                  </div>
                  <div>
                     <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">{item.title}</span>
                     <h3 className={`text-2xl md:text-3xl font-black ${item.color} mt-1`}>
                       {item.action}
                     </h3>
                  </div>
               </div>

               {/* Description */}
               <div className="mt-auto bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/50 text-gray-700 font-medium leading-relaxed shadow-sm">
                  {item.desc}
               </div>

               {/* Sub-Icon hint */}
               <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400">
                  <item.subIcon size={20} />
               </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

    </motion.div>
  );
};

export default AiCheatSheetSlide;
