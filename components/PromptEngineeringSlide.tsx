
import React, { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { User, Bot, HelpCircle, Target, Hammer, AlertTriangle, ArrowRight, MousePointerClick, MessageSquare } from 'lucide-react';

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

// Block Component for the logic stacks
const LogicBlock: React.FC<{
  id: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  colorClass: string;
  isGhost?: boolean; // For placeholder
}> = ({ id, title, subtitle, icon: Icon, colorClass, isGhost }) => {
  return (
    <motion.div
      layoutId={id}
      className={`relative p-3 md:p-4 rounded-xl border-2 flex items-center gap-3 md:gap-4 shadow-sm ${
        isGhost 
          ? 'bg-gray-50 border-dashed border-gray-200 opacity-50' 
          : `bg-white ${colorClass} border-current`
      }`}
    >
      <div className={`p-2 rounded-lg text-white ${isGhost ? 'bg-gray-300' : 'bg-current opacity-90'}`}>
        <Icon size={20} />
      </div>
      <div>
         <h4 className={`font-bold text-sm md:text-base ${isGhost ? 'text-gray-400' : 'text-gray-800'}`}>{title}</h4>
         <p className={`text-xs md:text-sm ${isGhost ? 'text-gray-300' : 'text-gray-500'}`}>{subtitle}</p>
      </div>
    </motion.div>
  );
};

const PromptEngineeringSlide: React.FC = () => {
  const [mode, setMode] = useState<'traditional' | 'ai'>('traditional');

  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-6 md:gap-10 px-2 md:px-0 py-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header */}
      <motion.div variants={itemVariants} className="text-center space-y-2">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-gray-800">
          给AI输入指令 (<span className="text-blue-600">Prompt</span>)
        </h2>
        <p className="text-lg md:text-2xl text-gray-600 font-medium">
          本质就是：<span className="border-b-4 border-blue-200">让它做事</span>
        </p>
      </motion.div>

      {/* 2. Interactive Logic Shift Animation */}
      <motion.div 
        variants={itemVariants}
        className="w-full bg-gray-100/50 rounded-3xl p-4 md:p-8 border border-gray-200 relative overflow-hidden"
      >
         {/* Toggle Switch */}
         <div className="flex justify-center mb-8 relative z-10">
            <div className="bg-white p-1 rounded-full shadow-md border border-gray-200 flex relative">
               {/* Background Slider */}
               <motion.div 
                 className="absolute top-1 bottom-1 bg-blue-600 rounded-full shadow-sm"
                 initial={false}
                 animate={{ 
                   left: mode === 'traditional' ? '4px' : '50%', 
                   width: 'calc(50% - 4px)',
                   x: mode === 'traditional' ? 0 : 0
                 }}
                 transition={{ type: "spring", stiffness: 300, damping: 30 }}
               />
               
               <button 
                 onClick={() => setMode('traditional')}
                 className={`relative z-10 px-6 py-2 rounded-full text-sm md:text-base font-bold transition-colors duration-200 ${mode === 'traditional' ? 'text-white' : 'text-gray-500 hover:text-gray-700'}`}
               >
                 传统做事逻辑
               </button>
               <button 
                 onClick={() => setMode('ai')}
                 className={`relative z-10 px-6 py-2 rounded-full text-sm md:text-base font-bold transition-colors duration-200 ${mode === 'ai' ? 'text-white' : 'text-gray-500 hover:text-gray-700'}`}
               >
                 AI 协作逻辑
               </button>
            </div>
         </div>

         {/* The Logic Columns */}
         <LayoutGroup>
           <div className="grid grid-cols-2 gap-4 md:gap-12 relative z-10">
              
              {/* Left Column: Human */}
              <div className="flex flex-col gap-4">
                 <div className="flex items-center gap-2 mb-2 justify-center">
                    <User className="text-blue-600" />
                    <span className="font-bold text-gray-700">我们 (指挥家)</span>
                 </div>
                 
                 <div className="flex flex-col gap-3 p-4 bg-white/50 rounded-2xl border border-blue-100 min-h-[300px]">
                    {/* Block: Why */}
                    <LogicBlock 
                      id="why" 
                      title="Why (背景)" 
                      subtitle="为什么做？" 
                      icon={HelpCircle} 
                      colorClass="text-purple-600 border-purple-200" 
                    />
                    
                    {/* Block: How (Only here in Traditional mode) */}
                    {mode === 'traditional' && (
                      <LogicBlock 
                        id="how" 
                        title="How (执行)" 
                        subtitle="怎么做？" 
                        icon={Hammer} 
                        colorClass="text-orange-600 border-orange-200" 
                      />
                    )}

                    {/* Block: What */}
                    <LogicBlock 
                      id="what" 
                      title="What (目标)" 
                      subtitle="做成啥样？" 
                      icon={Target} 
                      colorClass="text-emerald-600 border-emerald-200" 
                    />
                 </div>
              </div>

              {/* Right Column: AI */}
              <div className="flex flex-col gap-4">
                 <div className="flex items-center gap-2 mb-2 justify-center">
                    <Bot className="text-indigo-600" />
                    <span className="font-bold text-gray-700">AI (执行者)</span>
                 </div>

                 <div className="flex flex-col gap-3 p-4 bg-white/50 rounded-2xl border border-indigo-100 min-h-[300px] justify-center">
                    {mode === 'traditional' ? (
                       <div className="text-center text-gray-400 text-sm flex flex-col items-center gap-2">
                          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                            <Bot className="text-gray-400" />
                          </div>
                          <span>(空闲中)</span>
                       </div>
                    ) : (
                       <LogicBlock 
                        id="how" 
                        title="How (执行)" 
                        subtitle="具体执行细节" 
                        icon={Hammer} 
                        colorClass="text-orange-600 border-orange-200" 
                      />
                    )}
                 </div>
              </div>

              {/* Arrow Indicator showing movement */}
              <AnimatePresence>
                {mode === 'ai' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-lg border border-orange-200 text-orange-500 z-20"
                  >
                     <ArrowRight size={24} />
                  </motion.div>
                )}
              </AnimatePresence>

           </div>
         </LayoutGroup>

         {/* Summary Text */}
         <div className="mt-6 text-center">
            <p className="text-gray-600 text-lg">
               {mode === 'traditional' 
                 ? "传统模式：我们既要想清楚方向，又要亲手去搬砖。" 
                 : <>
                    思维转变：我们负责 <span className="font-bold text-purple-600">背景</span> 和 <span className="font-bold text-emerald-600">目标</span>，AI负责 <span className="font-bold text-orange-600">执行</span>。
                   </>
               }
            </p>
         </div>
      </motion.div>

      {/* 3. Deep Dive Cards: Context & Objective */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Context Card */}
        <div className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
           <div className="flex items-center gap-3 mb-4 border-b border-purple-100 pb-3">
              <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                <HelpCircle size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Context (背景)</h3>
              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full ml-auto">必须</span>
           </div>
           <div className="space-y-3">
             <p className="text-sm font-bold text-gray-500">你为什么要问这个问题？</p>
             <ul className="space-y-2 text-gray-700 text-sm md:text-base">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 shrink-0" />
                  <span>这件事发生在什么<span className="font-bold">场景</span>？</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 shrink-0" />
                  <span>面向什么<span className="font-bold">对象</span> (受众)？</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 shrink-0" />
                  <span>使用什么<span className="font-bold">渠道</span>？</span>
                </li>
             </ul>
           </div>
        </div>

        {/* Objective Card */}
        <div className="bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
           <div className="flex items-center gap-3 mb-4 border-b border-emerald-100 pb-3">
              <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Objective (目标)</h3>
              <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full ml-auto">必须</span>
           </div>
           <div className="space-y-3">
             <p className="text-sm font-bold text-gray-500">你要它干成什么样？</p>
             <ul className="space-y-2 text-gray-700 text-sm md:text-base">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                  <span>要<span className="font-bold">草稿</span>还是<span className="font-bold">最后成品</span>？</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                  <span>要<span className="font-bold">多方案选择</span>还是<span className="font-bold">精简版</span>？</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                  <span>是为了<span className="font-bold">说服、教学、记录</span>还是<span className="font-bold">理清思路</span>？</span>
                </li>
             </ul>
           </div>
        </div>

      </motion.div>

      {/* 4. Footer Warning */}
      <motion.div 
        variants={itemVariants}
        className="flex gap-4 items-start bg-red-50 border border-red-200 p-4 rounded-xl"
      >
         <div className="p-1 bg-red-100 rounded-full text-red-500 shrink-0 mt-1">
            <AlertTriangle size={20} />
         </div>
         <div>
            <h4 className="font-bold text-red-800 text-sm md:text-base mb-1">
              没有背景和目标 = 灾难
            </h4>
            <p className="text-sm text-red-700/80 leading-relaxed">
              就像你扔给新人同事一句：“你先随便搞搞”。<br className="md:hidden"/>
              结果通常可想而知 —— <span className="font-bold">做出来的东西完全没法用。</span>
            </p>
         </div>
      </motion.div>

    </motion.div>
  );
};

export default PromptEngineeringSlide;
