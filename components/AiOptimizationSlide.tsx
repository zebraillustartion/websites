
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ScanEye, RefreshCw, Zap, Scale, Sparkles } from 'lucide-react';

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

const AiOptimizationSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-7xl mx-auto flex flex-col gap-8 md:gap-12 px-2 md:px-0 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header Section */}
      <motion.div variants={itemVariants} className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl font-black text-gray-800">
          优化：从 <span className="text-gray-400">1</span> 到 <span className="text-blue-600 text-4xl md:text-6xl">1.1</span> 的进化
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          除了让它助力我们“0到1”（创作），我们更应该用它实现迭代。<br className="hidden md:block"/>
          这就是 <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">AI当“陪练”</span> —— 帮助我们反思、审核和优化。
        </p>
      </motion.div>

      {/* 2. Four Cards Grid */}
      <motion.div 
        variants={itemVariants} 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
      >
        
        {/* Card 1: 审核 (Audit) */}
        <div className="bg-white/60 backdrop-blur-md border border-red-100 rounded-3xl p-5 md:p-6 shadow-sm hover:shadow-md transition-all group flex flex-col">
           <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-red-100 text-red-600 rounded-xl group-hover:scale-110 transition-transform">
                <ScanEye size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">审核</h3>
           </div>
           
           <div className="space-y-3 flex-1">
             <div className="bg-white border border-red-50 p-3 rounded-xl text-sm text-gray-600 leading-relaxed shadow-sm">
                <p className="font-bold text-red-800 mb-1 text-xs">检查规范与风险</p>
                “请根据以下规范检查插画是否：<br/>
                ① 符合内容<br/>
                ② 是否有风险/不适宜儿童<br/>
                ③ 是否缺少知识点<br/>
                ④ 是否逻辑不一致”
             </div>
             <div className="bg-white border border-red-50 p-3 rounded-xl text-sm text-gray-600 leading-relaxed shadow-sm">
                <p className="font-bold text-red-800 mb-1 text-xs">交叉验证</p>
                “检查是否存在文化/法律风险？是否遗漏关键知识点？”
             </div>
           </div>
        </div>

        {/* Card 2: 优化 (Optimize) */}
        <div className="bg-white/60 backdrop-blur-md border border-blue-100 rounded-3xl p-5 md:p-6 shadow-sm hover:shadow-md transition-all group flex flex-col">
           <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl group-hover:scale-110 transition-transform">
                <RefreshCw size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">优化</h3>
           </div>
           
           <div className="space-y-3 flex-1">
             <div className="bg-white border border-blue-50 p-3 rounded-xl text-sm text-gray-600 leading-relaxed shadow-sm h-full flex flex-col">
                <p className="font-bold text-blue-800 mb-2 text-xs">方法论模型</p>
                <p className="mb-3 font-medium text-gray-800">“这是我的季度目标，请用 <span className="text-blue-600 font-bold">OKR</span> 和 <span className="text-blue-600 font-bold">SMART</span> 原则帮我优化。”</p>
                <div className="h-px bg-gray-100 w-full mb-2 mt-auto"></div>
                <p className="text-xs text-gray-500">利用成熟的方法论模型，把模糊的想法变成可执行的方案。</p>
             </div>
           </div>
        </div>

        {/* Card 3: 激发 (Inspire) */}
        <div className="bg-white/60 backdrop-blur-md border border-purple-100 rounded-3xl p-5 md:p-6 shadow-sm hover:shadow-md transition-all group flex flex-col">
           <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-xl group-hover:scale-110 transition-transform">
                <Sparkles size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">激发</h3>
           </div>
           
           <div className="space-y-3 flex-1">
             <div className="bg-white border border-purple-50 p-3 rounded-xl text-sm text-gray-600 leading-relaxed shadow-sm">
                <p className="font-bold text-purple-800 mb-1 text-xs">创意发散</p>
                “我要写一个关于 [主题] 的脚本，请提供 <span className="font-bold text-purple-600">5 个风格迥异</span> 的创意切入点。”
             </div>
             <div className="bg-white border border-purple-50 p-3 rounded-xl text-sm text-gray-600 leading-relaxed shadow-sm">
                <p className="font-bold text-purple-800 mb-1 text-xs">反常识建议</p>
                “基于这份方案，给我 <span className="font-bold text-purple-600">5 个反常识</span> 的优化建议。”
             </div>
             <div className="bg-white border border-purple-50 p-3 rounded-xl text-sm text-gray-600 leading-relaxed shadow-sm">
                <p className="font-bold text-purple-800 mb-1 text-xs">照镜子 (模拟客户)</p>
                “如果你是我的客户，你会对这份计划提出哪 <span className="font-bold text-purple-600">3 个质疑</span>？”
             </div>
           </div>
        </div>

        {/* Card 4: 演练 (Simulation) - Formerly High Level Play */}
        <div className="bg-white/60 backdrop-blur-md border border-orange-100 rounded-3xl p-5 md:p-6 shadow-sm hover:shadow-md transition-all group flex flex-col">
           <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-orange-100 text-orange-600 rounded-xl group-hover:scale-110 transition-transform">
                <Scale size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">演练</h3>
           </div>
           
           <div className="space-y-3 flex-1">
             <div className="bg-white border border-orange-50 p-3 rounded-xl text-sm text-gray-600 leading-relaxed shadow-sm h-full flex flex-col">
                <p className="font-bold text-orange-800 mb-2 text-xs flex items-center gap-1">
                    <Zap size={12} fill="currentColor" /> 法官 / 面试官模式
                </p>
                <p className="text-gray-700 mb-2">
                   “这是我做的一套方案，请你站在 <span className="text-orange-600 font-bold">[XXX角色]</span> 的角度，找出：
                </p>
                <ul className="list-decimal pl-4 space-y-1 text-gray-600 text-xs">
                   <li>逻辑不严谨的地方</li>
                   <li>可能被同事质疑的地方</li>
                   <li>实现成本被低估的地方</li>
                </ul>
                <div className="mt-auto pt-2 text-right">
                   <span className="text-[10px] text-orange-400 font-medium">* 强迫意识到盲点</span>
                </div>
             </div>
           </div>
        </div>

      </motion.div>

    </motion.div>
  );
};

export default AiOptimizationSlide;
