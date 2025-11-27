
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Lightbulb, Image as ImageIcon, Terminal, Share2, ArrowRight, User, Sparkles, AlertCircle, ChevronsRight } from 'lucide-react';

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

const steps = [
  {
    phase: "01. 策划与设计",
    tool: "LLM (大脑)",
    icon: Lightbulb,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    desc: "收集市场热点，生成策划草案，完善玩法机制，最终输出为清晰的GDD (企划文档)。"
  },
  {
    phase: "02. 美术与资产",
    tool: "AIGC (感官)",
    icon: ImageIcon,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    desc: "前期草图碰撞，生成具体美术资源 (UI/场景/立绘)，甚至制作角色动画。"
  },
  {
    phase: "03. 开发与整合",
    tool: "Agent (手脚)",
    icon: Terminal,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    desc: "编写底层运行代码，在资源匹配时自动Debug，辅助完成引擎内的逻辑整合。"
  },
  {
    phase: "04. 宣发与运营",
    tool: "Agent (自动化)",
    icon: Share2,
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    desc: "生成宣发文案，按各平台尺寸自动裁剪海报，并自动分发上传至各大平台。"
  }
];

const AiWorkflowSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-7xl mx-auto flex flex-col gap-6 md:gap-8 px-2 md:px-0 py-6 md:py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header */}
      <motion.div variants={itemVariants} className="text-center mb-2">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 pb-2">
          用AI打破创作的边界
        </h2>
        <p className="text-base md:text-xl text-gray-600 mt-2">
          以 <span className="font-bold text-indigo-600">“独立开发游戏”</span> 为例
        </p>
      </motion.div>

      {/* 2. The Workflow Pipeline */}
      <motion.div 
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 relative"
      >
        {/* Connector Line (Desktop) */}
        <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-orange-200 -z-10 rounded-full"></div>

        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            className={`relative bg-white/70 backdrop-blur-md border ${step.border} p-5 rounded-2xl shadow-sm flex flex-col gap-3 group hover:-translate-y-1 transition-transform duration-300`}
            variants={itemVariants}
          >
            {/* Phase Badge */}
            <div className={`absolute -top-3 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white border ${step.border} ${step.color} shadow-sm`}>
              {step.phase}
            </div>

            {/* Icon Header */}
            <div className="flex items-center gap-3 mt-2">
               <div className={`p-3 rounded-xl ${step.bg} ${step.color} group-hover:scale-110 transition-transform`}>
                 <step.icon size={24} />
               </div>
               <span className={`font-bold text-lg ${step.color}`}>{step.tool}</span>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              {step.desc}
            </p>

            {/* Mobile Arrow (Visual flow for vertical stack) */}
            {idx < steps.length - 1 && (
              <div className="md:hidden flex justify-center text-gray-300 py-1">
                <ArrowRight className="rotate-90" />
              </div>
            )}
            
            {/* Desktop Chevron (Visual flow) */}
            {idx < steps.length - 1 && (
               <div className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 text-gray-300 z-10">
                 <ChevronsRight size={24} />
               </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* 3. The "Me + AI" Value Proposition */}
      <motion.div 
        variants={itemVariants}
        className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden"
      >
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12">
          
          {/* Left: The Formula */}
          <div className="flex items-center gap-4 md:gap-6 bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/20">
             <div className="flex flex-col items-center">
               <User size={32} className="mb-1" />
               <span className="text-xs opacity-80 uppercase font-bold">Me</span>
             </div>
             <div className="text-2xl font-bold">+</div>
             <div className="flex flex-col items-center">
               <Sparkles size={32} className="mb-1 text-yellow-300" />
               <span className="text-xs opacity-80 uppercase font-bold">AI Team</span>
             </div>
          </div>

          {/* Right: The Outcome Text */}
          <div className="flex-1 text-center md:text-left">
             <h3 className="text-xl md:text-3xl font-bold mb-2 leading-tight">
               一个人 <span className="text-yellow-300">≈</span> 一支传统开发团队
             </h3>
             <p className="text-blue-100 text-sm md:text-lg leading-relaxed opacity-90">
               以极小的成本，极大地拓宽个人的创作边界。<br/>
               <span className="italic">只要你有创意，执行不再是阻碍。</span>
             </p>
          </div>
        </div>
      </motion.div>

      {/* 4. Reality Check Footer */}
      <motion.div 
        variants={itemVariants}
        className="flex gap-3 items-start justify-center text-gray-500 bg-gray-100/50 p-4 rounded-xl border border-gray-200 mx-auto max-w-4xl"
      >
         <AlertCircle size={18} className="flex-shrink-0 mt-0.5 text-gray-400" />
         <p className="text-xs md:text-sm leading-relaxed">
           <span className="font-bold text-gray-600">现实挑战：</span> 虽然AI让一切成为可能，但每个环节都充满挑战。
           尤其是当你涉足不熟悉的领域（如从未写过代码的人去Debug），解决问题的难度会比传统方式更高。
           <span className="block mt-1 text-gray-400">但至少，它给了你入场的门票。</span>
         </p>
      </motion.div>

    </motion.div>
  );
};

export default AiWorkflowSlide;
