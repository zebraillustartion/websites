
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { MessageCircle, Scissors, GitMerge, ArrowRight, CornerDownRight, RefreshCcw, Image as ImageIcon } from 'lucide-react';

// =========================================================================================
// ⬇️⬇️⬇️ 【请在这里替换图片链接】 ⬇️⬇️⬇️
// 卡片1：捕蝇草/植物示例图片
const VENUS_FLYTRAP_IMAGE = "https://i.pinimg.com/736x/47/48/6f/47486ffbbf7291581953ac49f22dea45.jpg";
// =========================================================================================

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

const PromptAdvancedTechniquesSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-6 px-2 md:px-0 py-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="text-center space-y-4 mb-2">
        <h2 className="text-3xl md:text-5xl font-black text-gray-800">
          提示词进阶技巧
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          和AI对话，不要指望“一击即中”。当你得不到满意的答案时，试试这些技巧：
        </p>
      </motion.div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full">

        {/* 1. 追问 (Follow-up) - Spans full width */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-12 bg-white/60 backdrop-blur-md border border-blue-200 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row gap-8"
        >
          <div className="flex-1 flex flex-col gap-4 justify-center">
             <div className="flex items-center gap-3 text-blue-600 mb-2">
                <div className="p-2 bg-blue-100 rounded-lg"><MessageCircle size={24} /></div>
                <h3 className="text-2xl font-bold">技巧一：追问 (Feedback)</h3>
             </div>
             
             <p className="text-gray-700 text-lg leading-relaxed font-medium">
               AI的第一版答案，是<span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded mx-1 font-bold">素材</span>，不是<span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded mx-1 font-bold">成品</span>。<br/>我们可以给反馈追问。
             </p>

             <div className="space-y-4 mt-2">
                <div className="bg-white border border-gray-200 p-4 rounded-xl rounded-tl-none shadow-sm relative group hover:border-blue-300 transition-colors">
                  <div className="absolute -top-3 left-0 bg-gray-200 text-gray-600 text-xs px-2 py-0.5 rounded-t-lg font-bold uppercase">Example: Text</div>
                  <p className="text-gray-600">“第二段太官方了，改成朋友聊天的感觉。”</p>
                </div>
                
                <div className="bg-white border border-gray-200 p-4 rounded-xl rounded-tl-none shadow-sm relative group hover:border-blue-300 transition-colors">
                   <div className="absolute -top-3 left-0 bg-gray-200 text-gray-600 text-xs px-2 py-0.5 rounded-t-lg font-bold uppercase">Example: Visual</div>
                   <p className="text-gray-600">“这张图的颜色和氛围我很喜欢，但是感觉更像幼苗，我想让它看起来像<span className="font-bold text-blue-600">成熟的捕蝇草</span>。”</p>
                </div>
             </div>
          </div>

          {/* Image Area */}
          <div className="flex-1 relative h-64 md:h-auto rounded-2xl overflow-hidden border-4 border-white shadow-lg group bg-gray-100">
             <img 
               src={VENUS_FLYTRAP_IMAGE} 
               alt="Venus Flytrap Example" 
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
             />
             <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-4 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 text-sm font-bold">
                   <ImageIcon size={16} /> 视觉反馈示例：成熟的捕蝇草
                </div>
             </div>
             {/* Always visible label on mobile/desktop default */}
             <div className="absolute top-4 right-4 bg-white/90 text-gray-800 px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
               <ImageIcon size={12} /> 图片反馈
             </div>
          </div>
        </motion.div>

        {/* 2. 拆分 (Breakdown) - Spans 7 cols */}
        <motion.div 
           variants={itemVariants}
           className="md:col-span-7 bg-white/60 backdrop-blur-md border border-purple-200 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col gap-4"
        >
           <div className="flex items-center gap-3 text-purple-600 mb-2">
              <div className="p-2 bg-purple-100 rounded-lg"><Scissors size={24} /></div>
              <h3 className="text-xl md:text-2xl font-bold">技巧二：拆分 (Breakdown)</h3>
           </div>
           
           <p className="text-gray-700 text-base md:text-lg">
             一次让干很复杂的事可能很困难，我们可以<span className="font-bold text-purple-600">分步输出</span>。
           </p>

           <div className="mt-auto bg-white border border-purple-100 rounded-xl p-4 md:p-6 shadow-inner">
              <div className="font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2 flex items-center gap-2">
                 <span className="bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded">任务</span>
                 “帮我做一份市场分析报告”
              </div>
              
              <div className="flex flex-col md:flex-row gap-2 md:gap-0 items-start md:items-center text-sm md:text-xs lg:text-sm overflow-x-auto pb-2 md:pb-0">
                 <div className="bg-purple-50 text-purple-700 px-3 py-2 rounded-lg font-bold whitespace-nowrap border border-purple-100">① 列出竞品</div>
                 <ArrowRight className="text-gray-300 mx-1 hidden md:block flex-shrink-0" size={16} />
                 <div className="md:hidden mx-auto text-gray-300">↓</div>

                 <div className="bg-purple-50 text-purple-700 px-3 py-2 rounded-lg font-bold whitespace-nowrap border border-purple-100">② 提取价格策略</div>
                 <ArrowRight className="text-gray-300 mx-1 hidden md:block flex-shrink-0" size={16} />
                 <div className="md:hidden mx-auto text-gray-300">↓</div>

                 <div className="bg-purple-50 text-purple-700 px-3 py-2 rounded-lg font-bold whitespace-nowrap border border-purple-100">③ 总结差异化</div>
                 <ArrowRight className="text-gray-300 mx-1 hidden md:block flex-shrink-0" size={16} />
                 <div className="md:hidden mx-auto text-gray-300">↓</div>

                 <div className="bg-emerald-50 text-emerald-700 px-3 py-2 rounded-lg font-bold whitespace-nowrap shadow-sm border border-emerald-200 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    ④ 生成PPT大纲
                 </div>
              </div>
           </div>
        </motion.div>

        {/* 3. 链式思考 (Chain of Thought) - Spans 5 cols */}
        <motion.div 
           variants={itemVariants}
           className="md:col-span-5 bg-white/60 backdrop-blur-md border border-orange-200 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col gap-4"
        >
           <div className="flex items-center gap-3 text-orange-600 mb-2">
              <div className="p-2 bg-orange-100 rounded-lg"><GitMerge size={24} /></div>
              <h3 className="text-xl md:text-2xl font-bold">技巧三：链式思考</h3>
           </div>

           <p className="text-gray-700 text-base md:text-lg">
             当结果不满意时，加一句魔法咒语：
             <span className="font-bold text-orange-600 block mt-1 bg-orange-50 px-2 py-1 rounded border border-orange-100 text-center">“让我们一步一步来思考”</span>
           </p>

           <div className="mt-auto space-y-3 bg-white p-4 rounded-xl border border-orange-100">
              <div className="flex items-start gap-2 text-sm text-gray-600">
                 <CornerDownRight size={16} className="mt-1 text-orange-400 shrink-0" />
                 <span>“这个答案太复杂，<span className="font-bold text-gray-800">简化一下</span>”</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-gray-600">
                 <CornerDownRight size={16} className="mt-1 text-orange-400 shrink-0" />
                 <span>“换个角度，从<span className="font-bold text-gray-800">用户体验角度</span>分析”</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-gray-600">
                 <RefreshCcw size={16} className="mt-1 text-orange-400 shrink-0" />
                 <span>“OK，<span className="font-bold text-gray-800">总结</span>你刚才的A、B两个版本，给我最终结论”</span>
              </div>
           </div>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default PromptAdvancedTechniquesSlide;
