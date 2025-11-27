
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Database, Languages, Network, Brain, Coins, Terminal, Zap } from 'lucide-react';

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

const LlmIntroductionSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-6 md:gap-10 px-2 md:px-0 h-full justify-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header Title */}
      <motion.div variants={itemVariants} className="text-center">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-gray-800 mb-2">
          <span className="text-blue-600">LLM</span> 全称 (Large Language Model)
        </h2>
        <h3 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-600">
          大型语言模型
        </h3>
      </motion.div>

      {/* Part 1: Breakdown (Large, Language, Model) */}
      <motion.div 
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex flex-col items-center text-center gap-2">
           <div className="p-2 bg-blue-100 text-blue-600 rounded-full"><Database size={24} /></div>
           <h4 className="font-bold text-blue-800 text-lg">大 (Large)</h4>
           <p className="text-sm text-gray-600">吸收了互联网上<span className="font-bold">海量</span>的文本数据，知识渊博。</p>
        </div>
        <div className="bg-purple-50 border border-purple-100 p-4 rounded-xl flex flex-col items-center text-center gap-2">
           <div className="p-2 bg-purple-100 text-purple-600 rounded-full"><Languages size={24} /></div>
           <h4 className="font-bold text-purple-800 text-lg">语言 (Language)</h4>
           <p className="text-sm text-gray-600">核心能力是<span className="font-bold">理解</span>和<span className="font-bold">生成</span>人类语言。</p>
        </div>
        <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex flex-col items-center text-center gap-2">
           <div className="p-2 bg-indigo-100 text-indigo-600 rounded-full"><Network size={24} /></div>
           <h4 className="font-bold text-indigo-800 text-lg">模型 (Model)</h4>
           <p className="text-sm text-gray-600">一个基于统计规律工作的<span className="font-bold">‘预测机器’</span>。</p>
        </div>
      </motion.div>

      {/* Part 2: Role & Capabilities */}
      <motion.div 
        variants={itemVariants}
        className="bg-white/40 backdrop-blur-md border border-white/50 rounded-2xl p-6 md:p-8 shadow-sm text-center space-y-4"
      >
        <p className="text-lg md:text-2xl text-gray-700 leading-relaxed">
          LLM是我们与AI交互的最主要入口，它扮演着
          <span className="relative inline-block mx-2 px-2 py-1">
            <span className="relative z-10 font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500 text-2xl md:text-3xl">团队大脑</span>
            <span className="absolute inset-0 bg-orange-100 transform -skew-x-12 rounded-md"></span>
          </span>
          的角色。
        </p>
        
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 text-sm md:text-base font-medium text-gray-600">
           {['归纳', '演绎', '翻译', '写作', '策划', '总结'].map(skill => (
             <span key={skill} className="bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100 flex items-center gap-1">
               <Zap size={14} className="text-yellow-500" /> {skill}
             </span>
           ))}
        </div>
        
        <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-300 to-transparent my-2"></div>

        <p className="text-sm md:text-base text-gray-500">
          它是用户的最主要切入口：对话聊天、智能搜索、AI文案、编程都高度依赖LLM。
        </p>
      </motion.div>

      {/* Part 3: Key Concepts Cards (Token & Prompt) */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
        
        {/* Card 1: Token */}
        <div className="relative bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start group">
           <div className="p-3 bg-emerald-100 rounded-xl text-emerald-600 shrink-0 group-hover:scale-110 transition-transform">
             <Coins size={28} />
           </div>
           <div>
             <h4 className="text-xl font-bold text-gray-800 mb-1 flex items-center gap-2">
               Token <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded">代币</span>
             </h4>
             <p className="text-sm text-gray-600 leading-relaxed mb-2">
               AI处理信息的<span className="font-bold text-emerald-600">‘最小单位’</span>。
               <br/>一个汉字 ≈ 1-2个Token。
             </p>
             <div className="text-xs text-emerald-700/80 bg-emerald-100/50 p-2 rounded-lg font-medium">
                关系到你能和AI‘说多长的话’ (上下文长度)，也直接决定使用成本。
             </div>
           </div>
        </div>

        {/* Card 2: Prompt */}
        <div className="relative bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start group">
           <div className="p-3 bg-gray-800 rounded-xl text-white shrink-0 group-hover:scale-110 transition-transform">
             <Terminal size={28} />
           </div>
           <div>
             <h4 className="text-xl font-bold text-gray-800 mb-1 flex items-center gap-2">
               Prompt <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded">提示词</span>
             </h4>
             <p className="text-sm text-gray-600 leading-relaxed mb-2">
               即你给AI的<span className="font-bold text-gray-900">指令</span>。
               这是你与AI大脑沟通的<span className="underline decoration-gray-300 underline-offset-2">唯一方式</span>。
             </p>
             <div className="text-xs text-gray-700 bg-gray-100 p-2 rounded-lg font-medium border-l-4 border-gray-400">
                指令的质量直接决定结果的质量。<br/>
                <span className="opacity-80 font-normal">好的Prompt要清晰、具体、有背景。</span>
             </div>
           </div>
        </div>

      </motion.div>

    </motion.div>
  );
};

export default LlmIntroductionSlide;
