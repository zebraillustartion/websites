
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Frown, TrendingUp, Heart, ArrowRight } from 'lucide-react';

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

const AiInsightPrinciplesSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-7xl mx-auto flex flex-col gap-8 md:gap-10 px-2 md:px-0 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header */}
      <motion.div variants={itemVariants} className="text-center space-y-4">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-gray-800">
          洞察需求的原则
        </h2>
        <h3 className="text-xl md:text-3xl font-bold text-gray-600">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-blue-500 to-purple-500">
            ‘抱怨-超越-热情’
          </span>
          原则
        </h3>
      </motion.div>

      {/* 2. C.S.P Cards Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        
        {/* Card 1: 抱怨 */}
        <div className="bg-gradient-to-b from-red-50 to-white border border-red-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group flex flex-col">
           <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-red-100 text-red-600 rounded-xl group-hover:scale-110 transition-transform">
                <Frown size={28} />
              </div>
              <h3 className="text-2xl font-black text-gray-800">抱怨</h3>
           </div>
           
           <p className="text-base text-gray-700 font-medium mb-6 min-h-[3rem]">
             发现自己工作生活中麻烦不合适的地方，想想可以用AI怎么优化他
           </p>
           
           <div className="space-y-4 mt-auto">
             <div className="bg-white p-4 rounded-xl border border-red-50 text-sm text-gray-600 shadow-sm leading-relaxed">
                <p className="font-bold text-red-800 mb-2">例子：我（抱怨）自己效率不高</p>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">→</span>
                    <span>用AI帮我“做”周计划</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">→</span>
                    <span>后面让AI“当教练”，帮我“优化”周计划</span>
                  </div>
                </div>
             </div>
             
             <div className="bg-white p-4 rounded-xl border border-red-50 text-sm text-gray-600 shadow-sm leading-relaxed">
                <p className="font-bold text-red-800 mb-2">例子：跟外包沟通插画需求</p>
                <div className="flex flex-col gap-1.5">
                  <p className="text-gray-500 italic text-xs mb-1">“要写很久 brief，而且还经常写不清楚”</p>
                  <div className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">→</span>
                    <span>用 AI 生成标准化 brief 模板，一次次套用</span>
                  </div>
                </div>
             </div>
           </div>
        </div>

        {/* Card 2: 超越 */}
        <div className="bg-gradient-to-b from-blue-50 to-white border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group flex flex-col">
           <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl group-hover:scale-110 transition-transform">
                <TrendingUp size={28} />
              </div>
              <h3 className="text-2xl font-black text-gray-800">超越</h3>
           </div>
           
           <p className="text-base text-gray-700 font-medium mb-6 min-h-[3rem]">
             发现你工作中“还行，但不咋地”的平庸事。
           </p>
           
           <div className="space-y-4 mt-auto">
             <div className="bg-white p-4 rounded-xl border border-blue-50 text-sm text-gray-600 shadow-sm leading-relaxed">
                <p className="font-bold text-blue-800 mb-2">例子：制定季度目标</p>
                <p className="text-gray-500 italic text-xs mb-1">“总感觉自己废话+错别字很多”</p>
                <div className="flex items-start gap-2">
                   <span className="text-blue-400 mt-1">→</span>
                   <span>使用AI来帮我审核，优化语句</span>
                </div>
             </div>
             
             <div className="bg-white p-4 rounded-xl border border-blue-50 text-sm text-gray-600 shadow-sm leading-relaxed">
                <p className="font-bold text-blue-800 mb-2">例子：教材插图审稿</p>
                <p className="text-gray-500 italic text-xs mb-1">“标准靠口口相传，总有人会遗漏”</p>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-start gap-2">
                    <span className="text-blue-400 mt-1">→</span>
                    <span>用 AI 帮你把隐性标准整理成 QA checklist</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-blue-400 mt-1">→</span>
                    <span>再用 AI 做第一轮机器审核</span>
                  </div>
                </div>
             </div>
           </div>
        </div>

        {/* Card 3: 热情 */}
        <div className="bg-gradient-to-b from-purple-50 to-white border border-purple-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group flex flex-col">
           <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-xl group-hover:scale-110 transition-transform">
                <Heart size={28} />
              </div>
              <h3 className="text-2xl font-black text-gray-800">热情</h3>
           </div>
           
           <p className="text-base text-gray-700 font-medium mb-6 min-h-[3rem]">
             找到你“一直想做，但没能力/时间做”的事
           </p>
           
           <div className="space-y-4 mt-auto h-full">
             <div className="bg-white p-4 rounded-xl border border-purple-50 text-sm text-gray-600 shadow-sm leading-relaxed h-full flex flex-col justify-center">
                <p className="font-bold text-purple-800 mb-3">例子：想做动画</p>
                <p className="text-gray-500 italic mb-3">“之前对我来说天方夜谭”</p>
                
                <p className="mb-2 font-medium text-gray-800">最近通过aigc视频+生图我就可以做了：</p>
                
                <div className="flex flex-col gap-2 pl-2 border-l-2 border-purple-100">
                   <div>脚本的设计</div>
                   <div>概念图</div>
                   <div>最终制作</div>
                </div>
                
                <div className="mt-3 pt-3 border-t border-purple-50 text-purple-700 font-bold flex items-center gap-2">
                   <SparklesIcon size={16} /> 每一个环节都可以AI优化
                </div>
             </div>
           </div>
        </div>

      </motion.div>

      {/* 3. Footer */}
      <motion.div variants={itemVariants} className="text-center mt-4">
        <p className="text-lg md:text-2xl text-gray-700 font-medium">
          用这个逻辑，你一定能找到AI的用武之地。
        </p>
      </motion.div>

    </motion.div>
  );
};

// Simple Sparkles component since it wasn't imported initially and I want to avoid import errors if not present
const SparklesIcon = ({ size = 24, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M9 5h4" />
  </svg>
);

export default AiInsightPrinciplesSlide;
