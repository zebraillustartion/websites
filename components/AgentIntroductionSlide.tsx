import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Bot, Brain, Plus, Search, Eye, Plug, ShieldAlert, Cpu, Globe, MousePointerClick, FileText, ArrowRight, Layers } from 'lucide-react';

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

const AgentIntroductionSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-8 md:gap-12 px-2 md:px-0 py-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header Section */}
      <motion.div variants={itemVariants} className="text-center space-y-2">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-800">
          <span className="text-emerald-600">Agent</span> - 智能体
        </h2>
        <div className="inline-block bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 px-4 py-1.5 rounded-full text-sm md:text-base font-bold tracking-wide border border-emerald-200 mt-2">
          🔥 AI行业预测的下一个爆发热点
        </div>
      </motion.div>

      {/* 2. Definition Animation (Equation) */}
      <motion.div 
        variants={itemVariants}
        className="w-full bg-white/40 backdrop-blur-md border border-white/60 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-6 relative overflow-hidden"
      >
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 bg-emerald-500/5 blur-[80px] rounded-full -z-10" />

        {/* Inputs Group */}
        <div className="flex items-center justify-center gap-4 md:gap-8 flex-shrink-0">
            {/* Part A: Proxy */}
            <div className="flex flex-col items-center gap-2 text-center">
               <div className="w-14 h-14 md:w-16 md:h-16 bg-white rounded-2xl shadow-sm border border-gray-200 flex items-center justify-center">
                 <FileText size={28} className="text-gray-400" />
               </div>
               <span className="font-bold text-gray-600">代理 (Proxy)</span>
            </div>

            {/* Plus Sign */}
            <div className="text-gray-400">
              <Plus size={24} strokeWidth={3} />
            </div>

            {/* Part B: Autonomy */}
            <div className="flex flex-col items-center gap-2 text-center">
               <div className="w-14 h-14 md:w-16 md:h-16 bg-white rounded-2xl shadow-sm border border-gray-200 flex items-center justify-center relative overflow-hidden">
                 <Brain size={28} className="text-purple-500 z-10" />
                 <motion.div 
                   className="absolute inset-0 bg-purple-100/50"
                   animate={{ opacity: [0.3, 0.6, 0.3] }}
                   transition={{ duration: 2, repeat: Infinity }}
                 />
               </div>
               <span className="font-bold text-gray-600">自主性 (Autonomy)</span>
            </div>
        </div>

        {/* Arrow */}
        <div className="hidden lg:block text-emerald-500/50">
           <ArrowRight size={32} strokeWidth={3} />
        </div>
        <div className="lg:hidden text-emerald-500/50 rotate-90 my-2">
           <ArrowRight size={24} strokeWidth={3} />
        </div>

        {/* Result: Agent (Detailed Card) */}
        <motion.div 
          className="flex-1 bg-white/50 rounded-2xl border border-emerald-100 p-4 md:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 w-full lg:w-auto"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
           {/* Agent Icon */}
           <div className="flex flex-col items-center gap-1 flex-shrink-0 mt-1">
               <div className="relative w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg shadow-emerald-200 flex items-center justify-center text-white">
                 <Bot size={36} />
                 {/* Ping Effect */}
                 <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-200"></span>
                 </span>
               </div>
               <span className="font-black text-lg text-emerald-700">Agent</span>
           </div>

           {/* Detailed Text Lines */}
           <div className="flex flex-col gap-2 text-sm md:text-base text-gray-700 w-full">
               <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>自主理解任务</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>分解步骤</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>调用工具</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>完成目标</span>
               </div>
               <div className="mt-1 pt-2 border-t border-emerald-100 text-xs md:text-sm text-emerald-700 font-bold">
                  而无需人类每步干预
               </div>
           </div>
        </motion.div>
      </motion.div>

      {/* 3. Enabling Technologies (Grid) */}
      <motion.div variants={itemVariants} className="space-y-4">
        <h3 className="text-center text-gray-500 text-sm md:text-base font-medium uppercase tracking-widest">
          为什么突然这么强？三大核心能力赋能
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Card 1: Multimodality */}
          <div className="bg-indigo-50/50 border border-indigo-100 p-5 rounded-2xl flex flex-col gap-3 hover:bg-indigo-50 transition-colors">
             <div className="flex items-center gap-2 text-indigo-700 font-bold text-lg">
                <Eye size={20} /> Multimodality
             </div>
             <p className="text-sm text-gray-600 leading-relaxed">
               <span className="font-bold">多模态功能</span>：让AI不只读文字，还能看懂图片、听懂音频、看懂视频。
             </p>
          </div>

          {/* Card 2: RAG */}
          <div className="bg-blue-50/50 border border-blue-100 p-5 rounded-2xl flex flex-col gap-3 hover:bg-blue-50 transition-colors">
             <div className="flex items-center gap-2 text-blue-700 font-bold text-lg">
                <Search size={20} /> RAG
             </div>
             <p className="text-sm text-gray-600 leading-relaxed">
               <span className="font-bold">检索增强生成</span>：回答前先去“查资料”。让回答更准，并能利用最新的外部信息。
             </p>
          </div>

          {/* Card 3: MoE */}
          <div className="bg-orange-50/50 border border-orange-100 p-5 rounded-2xl flex flex-col gap-3 hover:bg-orange-50 transition-colors">
             <div className="flex items-center gap-2 text-orange-700 font-bold text-lg">
                <Layers size={20} /> MoE
             </div>
             <p className="text-sm text-gray-600 leading-relaxed">
               <span className="font-bold">混合专家模型</span>：术业有专攻。把问题分发给最擅长的小模型处理，又快又好。
             </p>
          </div>
        </div>

        <div className="text-center text-gray-500 text-sm pt-2 italic">
           👉 大模型现在能<span className="font-bold text-indigo-600">看</span>、能<span className="font-bold text-indigo-600">听</span>、能<span className="font-bold text-blue-600">找</span>、能<span className="font-bold text-orange-600">分工</span>，效率倍增。
        </div>
      </motion.div>

      {/* 4. The "Hands and Feet" (API/MCP) */}
      <motion.div 
        variants={itemVariants}
        className="bg-white/60 backdrop-blur-md border border-gray-200 rounded-2xl p-6 relative overflow-hidden"
      >
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 relative z-10">
           
           {/* Left: The Brain */}
           <div className="flex flex-col items-center text-center w-full md:w-auto">
             <div className="p-3 bg-gray-100 rounded-full mb-2">
                <Brain size={32} className="text-gray-600" />
             </div>
             <span className="font-bold text-gray-700">大模型大脑</span>
             <span className="text-xs text-gray-400">决策中心</span>
           </div>

           {/* Center: The Connector (API/MCP) */}
           <div className="flex-1 flex flex-col items-center text-center relative w-full">
              {/* Connecting Line */}
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 hidden md:block"></div>
              <div className="absolute left-1/2 top-0 h-full w-1 bg-gray-200 -z-10 md:hidden"></div>

              <div className="bg-white px-6 py-2 rounded-full border border-emerald-200 shadow-sm flex flex-col items-center gap-1 z-20">
                 <div className="flex items-center gap-2 font-bold text-emerald-600">
                    <Plug size={18} /> API / MCP
                 </div>
                 <span className="text-[10px] text-gray-500 uppercase tracking-widest bg-gray-50 px-2 rounded">Protocol</span>
              </div>
              <p className="text-xs text-gray-500 mt-2 bg-white/80 px-2">
                给了AI <span className="font-bold text-emerald-600">"手"</span> 和 <span className="font-bold text-emerald-600">"脚"</span>
              </p>
           </div>

           {/* Right: The Tools */}
           <div className="flex flex-col items-center text-center gap-3 w-full md:w-auto">
              <div className="flex gap-2">
                 <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><Globe size={20} /></div>
                 <div className="p-2 bg-purple-100 text-purple-600 rounded-lg"><MousePointerClick size={20} /></div>
                 <div className="p-2 bg-green-100 text-green-600 rounded-lg"><FileText size={20} /></div>
              </div>
              <div>
                <span className="font-bold text-gray-700">外部世界</span>
                <p className="text-xs text-gray-400">浏览器 / 软件 / 邮箱</p>
              </div>
           </div>
        </div>
      </motion.div>

      {/* 5. Warning Block */}
      <motion.div 
        variants={itemVariants} 
        className="mt-2 bg-red-50 border-l-4 border-red-400 p-4 md:p-5 rounded-r-xl flex gap-4 items-start"
      >
         <div className="mt-0.5 flex-shrink-0 text-red-500">
            <ShieldAlert size={24} />
         </div>
         <div className="space-y-2">
            <h4 className="font-bold text-red-800 text-sm md:text-base flex items-center gap-2">
               现状与警示 
               <span className="bg-red-200 text-red-800 text-[10px] px-2 py-0.5 rounded-full">Early Stage</span>
            </h4>
            <ul className="text-sm text-red-900/80 space-y-1 list-disc list-inside">
               <li><span className="font-bold">协议缺失</span>：Agent还处于早期，缺乏统一标准（例如很难直接操控 Adobe 全家桶）。</li>
               <li><span className="font-bold">安全风险</span>：给予AI自动操作电脑、账户、支付的权限极具风险，请务必谨慎授权。</li>
            </ul>
         </div>
      </motion.div>

    </motion.div>
  );
};

export default AgentIntroductionSlide;