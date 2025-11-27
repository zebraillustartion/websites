import React from 'react';
import { motion, Variants } from 'framer-motion';
import { UserCog, Ban, LayoutTemplate, XCircle, CheckCircle2, ArrowRight } from 'lucide-react';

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

const AdvancedPromptSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-8 md:gap-10 px-2 md:px-0 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header */}
      <motion.div variants={itemVariants} className="text-center space-y-4">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-gray-800">
          让结果更清晰：给AI<span className="text-blue-600">具体的方向</span>
        </h2>
        <p className="text-base md:text-xl text-gray-600 max-w-3xl mx-auto">
          虽然是AI在执行，但作为指挥家，我们可以通过三个维度来控制它的输出质量。
        </p>
      </motion.div>

      {/* 2. R-C-F Pillars */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Role */}
        <div className="bg-gradient-to-b from-purple-50 to-white border border-purple-100 rounded-2xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
           <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
              <UserCog size={28} />
           </div>
           <div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Role 角色</h3>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">思维校准</p>
           </div>
           <p className="text-sm text-gray-600 leading-relaxed">
             设定一个角色，是<span className="font-bold text-purple-600">快速校准</span>AI思维模式的最佳方法。
           </p>
           <div className="mt-auto bg-purple-50 p-3 rounded-lg text-xs text-purple-800 font-medium border border-purple-100">
             “请你扮演一个资深艺术总监...”
           </div>
        </div>

        {/* Constraint */}
        <div className="bg-gradient-to-b from-orange-50 to-white border border-orange-100 rounded-2xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
           <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
              <Ban size={28} />
           </div>
           <div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Constraint 限制</h3>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">边界控制</p>
           </div>
           <p className="text-sm text-gray-600 leading-relaxed">
             对AI进行限制，防止它天马行空。明确<span className="font-bold text-orange-600">不要做什么</span>。
           </p>
           <div className="mt-auto bg-orange-50 p-3 rounded-lg text-xs text-orange-800 font-medium border border-orange-100">
             “不要使用专业术语，内容控制在200字以内。”
           </div>
        </div>

        {/* Format */}
        <div className="bg-gradient-to-b from-blue-50 to-white border border-blue-100 rounded-2xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
           <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
              <LayoutTemplate size={28} />
           </div>
           <div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Format 格式</h3>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">呈现方式</p>
           </div>
           <p className="text-sm text-gray-600 leading-relaxed">
             规定输出的形式。表格？列表？Markdown？这直接影响<span className="font-bold text-blue-600">阅读体验</span>。
           </p>
           <div className="mt-auto bg-blue-50 p-3 rounded-lg text-xs text-blue-800 font-medium border border-blue-100">
             “请用表格形式输出，包含两列：优、缺点。”
           </div>
        </div>

      </motion.div>

      {/* 3. Comparison Section */}
      <motion.div variants={itemVariants} className="mt-4">
         <div className="flex items-center gap-4 mb-4 justify-center">
            <div className="h-px bg-gray-200 w-24"></div>
            <span className="text-gray-400 font-bold uppercase tracking-widest text-sm">Case Study</span>
            <div className="h-px bg-gray-200 w-24"></div>
         </div>

         <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center bg-gray-50/50 rounded-3xl p-6 md:p-10 border border-gray-100">
            
            {/* Bad Prompt */}
            <div className="flex flex-col gap-3 opacity-70 hover:opacity-100 transition-opacity">
               <div className="flex items-center gap-2 text-red-500 font-bold">
                  <XCircle size={20} /> 小白指令
               </div>
               <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-gray-600 min-h-[120px] flex items-center justify-center text-center">
                  “分析一下我们的竞争对手。”
               </div>
               <p className="text-xs text-center text-gray-400">
                 结果：AI不知道是谁，不知道分析什么维度，给出一堆废话。
               </p>
            </div>

            {/* Arrow Connector */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full border border-gray-200 items-center justify-center text-gray-400 shadow-sm z-10">
               <ArrowRight size={20} />
            </div>

            {/* Good Prompt */}
            <div className="flex flex-col gap-3">
               <div className="flex items-center gap-2 text-emerald-600 font-bold">
                  <CheckCircle2 size={20} /> 高手指令
               </div>
               <div className="bg-white p-4 rounded-xl shadow-md border border-emerald-100 text-gray-800 text-sm leading-relaxed relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                  <p>
                    <span className="text-purple-600 font-bold">[Role]</span> 作为顶级咨询公司顾问帮我分析竞争对手A。<br/>
                    <span className="text-blue-600 font-bold">[Format]</span> 请按以下结构输出：<br/>
                    1. 核心产品特点；<br/>
                    2. 近期市场活动与主打卖点；<br/>
                    3. 用户反馈中的主要优缺点；<br/>
                    <span className="text-orange-600 font-bold">[Constraint]</span> 最后总结三点给我们的启示，每点不超过50字。
                  </p>
               </div>
               <p className="text-xs text-center text-emerald-600/70 font-medium">
                 结果：结构清晰，重点突出，直接可用。
               </p>
            </div>

         </div>
      </motion.div>

    </motion.div>
  );
};

export default AdvancedPromptSlide;