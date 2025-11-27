
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Target, Layers, ArrowRight, Lightbulb, PenTool, Layout, CheckCircle2, MousePointerClick } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

// --- Data Definitions ---

type FrameworkKey = 'APE' | 'SPAR' | 'CARE' | 'TRACE' | 'CRISPE';

interface FrameworkData {
  id: FrameworkKey;
  name: string;
  desc: string;
  color: string;
  bg: string;
  border: string;
  elements: { label: string; text: string }[];
  example: {
    context: string;
    prompt_parts: { label: string; content: string }[];
  };
}

const frameworks: FrameworkData[] = [
  {
    id: 'APE',
    name: 'APE 框架',
    desc: '适用于目标驱动型任务，强调行动、目的与预期结果。',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    elements: [
      { label: 'A (Action)', text: '行动 - 你要做什么' },
      { label: 'P (Purpose)', text: '目的 - 为什么要做' },
      { label: 'E (Expectation)', text: '期望 - 想要什么结果' },
    ],
    example: {
      context: '撰写一篇关于AI如何赋能教育的文章',
      prompt_parts: [
        { label: 'Action', content: '撰写一篇关于AI如何赋能教育的文章。' },
        { label: 'Purpose', content: '用于品牌公众号内容投放，吸引教育行业关注。' },
        { label: 'Expectation', content: '语气要专业且充满前瞻性，重点提升品牌在行业中的权威感。' },
      ]
    }
  },
  {
    id: 'SPAR',
    name: 'SPAR 框架',
    desc: '聚焦问题解决路径，强调背景、问题、行动和结果。',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    elements: [
      { label: 'S (Situation)', text: '情境' },
      { label: 'P (Problem)', text: '问题' },
      { label: 'A (Action)', text: '行动' },
      { label: 'R (Result)', text: '结果' },
    ],
    example: {
      context: '优化幼儿绘本插画建议',
      prompt_parts: [
        { label: 'Situation', content: '我们正在开发一套针对 3-5 岁幼儿的英语启蒙绘本。' },
        { label: 'Problem', content: '目前的背景插画细节太丰富、颜色太杂，导致画面重点不突出，小朋友找不到主角。' },
        { label: 'Action', content: '请给出插画调整的方案细节。' },
        { label: 'Result', content: '确保主角（小兔子）与背景有清晰的视觉分离，让小朋友的注意力 100% 聚焦在主角的动作上。' },
      ]
    }
  },
  {
    id: 'CARE',
    name: 'CARE 框架',
    desc: '经典沟通框架，通过上下文、行动、结果、示例四个维度精准表达。',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    elements: [
      { label: 'C (Context)', text: '上下文/背景' },
      { label: 'A (Action)', text: '行动/操作' },
      { label: 'R (Result)', text: '结果/目标' },
      { label: 'E (Example)', text: '示例/参考' },
    ],
    example: {
      context: '环保主题新品发布会策略',
      prompt_parts: [
        { label: 'Context', content: '我们正在为环保主题准备一场产品发布会。' },
        { label: 'Action', content: '请帮助我们制定一份完整的宣传策略。' },
        { label: 'Result', content: '目标是提高新品曝光度并传达品牌环保理念。' },
        { label: 'Example', content: '参考 Patagonia 的 “Don’t Buy This Jacket” 广告风格，反向营销。' },
      ]
    }
  },
  {
    id: 'TRACE',
    name: 'TRACE 框架',
    desc: '任务导向型，涵盖任务、请求、行动、背景、示例。',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
    elements: [
      { label: 'T (Task)', text: '任务' },
      { label: 'R (Request)', text: '请求' },
      { label: 'A (Action)', text: '行动' },
      { label: 'C (Context)', text: '背景' },
      { label: 'E (Example)', text: '示例' },
    ],
    example: {
      context: '生成科学教材示意图提示词',
      prompt_parts: [
        { label: 'Task', content: '帮我写提示词，绘制一张解释“光合作用”原理的示意图。' },
        { label: 'Request', content: '需要包含太阳、云朵、树叶、水滴四个核心元素，并用箭头表示能量流动。' },
        { label: 'Action', content: '将复杂的生物学过程，简化为儿童能看懂的三个视觉步骤（光照 -> 喝水 -> 吐气）。' },
        { label: 'Context', content: '这是用在小学《自然科学》教材里的，风格必须严谨但不能死板。' },
        { label: 'Example', content: '请参考科普视频风格：扁平矢量风、粗描边、高亮色块。' },
      ]
    }
  },
  {
    id: 'CRISPE',
    name: 'CRISPE 框架',
    desc: '适合生成多个版本的创意或策略型内容，角色扮演感强。',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    elements: [
      { label: 'C (Capacity)', text: '能力与角色' },
      { label: 'R (Insight)', text: '洞察/背景知识' },
      { label: 'I (Instruction)', text: '指令' },
      { label: 'S (Style)', text: '风格' },
      { label: 'P (Personality)', text: '人格特征' },
      { label: 'E (Experiment)', text: '实验(多版本)' },
    ],
    example: {
      context: '设计反派角色',
      prompt_parts: [
        { label: 'Capacity', content: '你是皮克斯 (Pixar) 的资深角色设计师，擅长设计令人过目不忘的动画形象。' },
        { label: 'Insight', content: '孩子们更容易对有“反差萌”的角色产生共情（比如外表强壮但内心胆小的狮子）。' },
        { label: 'Instruction', content: '请设计一个教小朋友“讲卫生”的“细菌大王”反派角色。' },
        { label: 'Style', content: '3D 粘土风格 (Claymorphism)，Q版头身比，色彩使用令人不适的脏绿色和紫色。' },
        { label: 'Personality', content: '虽然是反派，但要看起来有点笨拙、滑稽，而不是可怕，不要吓到孩子。' },
        { label: 'Experiment', content: '请生成三个版本：1. 圆形的胖子；2. 瘦长的竹竿；3. 液态的史莱姆。' },
      ]
    }
  },
];

const PromptFrameworksSlide: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FrameworkKey>('APE');

  const activeFramework = frameworks.find(f => f.id === activeTab) || frameworks[0];

  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-6 md:gap-8 px-2 md:px-0 py-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header & Master Formula */}
      <motion.div variants={itemVariants} className="text-center space-y-6">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-gray-800">
          提示词万能公式
        </h2>
        
        {/* The Formula Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-2 md:gap-0 max-w-4xl mx-auto">
           {/* Part 1: Context */}
           <div className="flex-1 bg-white border-2 border-purple-200 rounded-xl md:rounded-r-none md:border-r-0 p-4 flex flex-col items-center justify-center relative group hover:bg-purple-50 transition-colors">
              <span className="text-xs font-bold text-purple-500 uppercase tracking-widest mb-1">Must Have</span>
              <div className="flex items-center gap-2 text-purple-700 font-bold text-lg md:text-xl">
                 <Layers size={20} /> 背景 (Context)
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-gray-800 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                必要的信息
              </div>
           </div>

           {/* Plus Icon */}
           <div className="hidden md:flex items-center justify-center bg-gray-100 border-y-2 border-gray-200 px-2 text-gray-400">
             <span className="font-bold">+</span>
           </div>

           {/* Part 2: Modifiers (Role/Constraint/Format) */}
           <div className="flex-1 bg-white border-2 border-blue-200 rounded-xl md:rounded-none p-4 flex flex-col items-center justify-center relative group hover:bg-blue-50 transition-colors">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">Optional</span>
              <div className="flex items-center gap-2 text-blue-700 font-bold text-lg md:text-xl text-center">
                 <Box size={20} /> 角色/限制/格式
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-gray-800 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                让结果更精准的“调节旋钮”
              </div>
           </div>

           {/* Plus Icon */}
           <div className="hidden md:flex items-center justify-center bg-gray-100 border-y-2 border-gray-200 px-2 text-gray-400">
             <span className="font-bold">+</span>
           </div>

           {/* Part 3: Objective */}
           <div className="flex-1 bg-white border-2 border-emerald-200 rounded-xl md:rounded-l-none md:border-l-0 p-4 flex flex-col items-center justify-center relative group hover:bg-emerald-50 transition-colors">
              <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-1">Must Have</span>
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-lg md:text-xl">
                 <Target size={20} /> 目标 (Objective)
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-gray-800 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                到底要干成什么样？
              </div>
           </div>
        </div>

        <p className="text-gray-500 text-sm md:text-base">
          一切提示词根据这个框架就可以得到比较合适的答案。以下是基于此逻辑演变的<span className="font-bold text-gray-800">5个高频框架</span>：
        </p>
      </motion.div>

      {/* 2. Frameworks Gallery */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-6 md:gap-8 h-full min-h-[400px]">
        
        {/* Left: Navigation Tabs */}
        <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 md:w-1/4 shrink-0">
          {frameworks.map((fw) => (
            <button
              key={fw.id}
              onClick={() => setActiveTab(fw.id)}
              className={`flex items-center gap-3 p-3 md:p-4 rounded-xl transition-all duration-300 border text-left min-w-[120px] ${
                activeTab === fw.id
                  ? `bg-white ${fw.border} shadow-md scale-105 z-10`
                  : 'bg-white/40 border-transparent hover:bg-white/60 text-gray-500'
              }`}
            >
              <div className={`font-black text-xl md:text-2xl w-8 ${activeTab === fw.id ? fw.color : 'text-gray-300'}`}>
                {fw.id[0]}
              </div>
              <div className="flex flex-col">
                <span className={`font-bold text-sm md:text-base ${activeTab === fw.id ? 'text-gray-800' : 'text-gray-500'}`}>
                  {fw.id}
                </span>
                {activeTab === fw.id && (
                  <motion.span 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
                    className="text-[10px] text-gray-400 hidden md:block"
                  >
                    {fw.name.split(' ')[1]}
                  </motion.span>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Right: Detail Card */}
        <div className="flex-1 relative">
           <AnimatePresence mode='wait'>
             <motion.div
               key={activeTab}
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               transition={{ duration: 0.3 }}
               className={`h-full bg-white/70 backdrop-blur-xl border ${activeFramework.border} rounded-3xl p-6 md:p-8 shadow-sm flex flex-col gap-6`}
             >
                {/* Card Header */}
                <div className="flex items-start justify-between">
                   <div>
                     <h3 className={`text-2xl md:text-3xl font-black ${activeFramework.color} mb-2`}>
                       {activeFramework.name}
                     </h3>
                     <p className="text-gray-600 font-medium">
                       {activeFramework.desc}
                     </p>
                   </div>
                   <div className={`p-3 rounded-full ${activeFramework.bg} ${activeFramework.color} hidden md:block`}>
                      <Lightbulb size={24} />
                   </div>
                </div>

                {/* Structure Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                   {activeFramework.elements.map((el, idx) => (
                     <div key={idx} className={`bg-white border ${activeFramework.border} p-3 rounded-xl shadow-sm flex flex-col`}>
                        <span className={`text-xs font-bold ${activeFramework.color} opacity-80 mb-1`}>Element</span>
                        <span className="font-bold text-gray-700 text-sm md:text-base">{el.label}</span>
                        <span className="text-xs text-gray-500 mt-1">{el.text.split('-')[1] || el.text}</span>
                     </div>
                   ))}
                </div>

                {/* Example Section */}
                <div className={`mt-auto bg-white border ${activeFramework.border} rounded-2xl p-5 md:p-6 shadow-inner relative overflow-hidden`}>
                   <div className={`absolute top-0 left-0 w-1 h-full ${activeFramework.bg.replace('bg-', 'bg-gradient-to-b from-').replace('-50', '-500')} to-white`}></div>
                   
                   <div className="flex items-center gap-2 mb-4">
                      <PenTool size={16} className={activeFramework.color} />
                      <span className="font-bold text-gray-800 text-sm uppercase tracking-widest">Example Case</span>
                   </div>

                   <div className="space-y-3">
                      {activeFramework.example.prompt_parts.map((part, i) => (
                        <div key={i} className="flex gap-3 text-sm md:text-base leading-relaxed">
                           <span className={`font-bold ${activeFramework.color} w-16 md:w-24 shrink-0 text-right`}>
                             {part.label}:
                           </span>
                           <span className="text-gray-700">
                             {part.content}
                           </span>
                        </div>
                      ))}
                   </div>
                </div>

             </motion.div>
           </AnimatePresence>
        </div>

      </motion.div>
    </motion.div>
  );
};

export default PromptFrameworksSlide;
