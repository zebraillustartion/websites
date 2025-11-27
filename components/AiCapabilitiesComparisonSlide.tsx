import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Database, Repeat, Wand2, Binary, AlertTriangle, ShieldAlert, LightbulbOff, CheckCircle2, XCircle } from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

interface CapabilityItem {
  title: string;
  desc: string;
  example?: string;
  icon: React.ElementType;
}

const strengths: CapabilityItem[] = [
  { 
    title: "数据收集与分析", 
    desc: "能处理海量数据，快速提取模式", 
    example: "快速处理1w字的文档，提取重点",
    icon: Database 
  },
  { 
    title: "自动化重复任务", 
    desc: "基于已学规律，能高效复制生产", 
    example: "提供首尾帧，补全中间帧生成视频",
    icon: Repeat 
  },
  { 
    title: "内容生成与变体扩展", 
    desc: "擅长在现有数据基础上组合创新，缝合概念", 
    example: "生成穿奥特曼衣服的米老鼠",
    icon: Wand2 
  },
  { 
    title: "结构规则提炼", 
    desc: "适合结构化、规则清晰、可拆解的任务", 
    example: "AI编程，AI规划时间表",
    icon: Binary 
  },
];

const weaknesses: CapabilityItem[] = [
  { 
    title: "精准的事实", 
    desc: "没有“常识数据库”，只能根据概率预测", 
    icon: AlertTriangle 
  },
  { 
    title: "风险把控", 
    desc: "模式是猜测，总有风向猜错；鼓励产出答案会导致幻觉", 
    icon: ShieldAlert 
  },
  { 
    title: "真正的创新", 
    desc: "只能在原有的数据上猜测和组合，人类已有数据是它的上限", 
    icon: LightbulbOff 
  },
];

const CapabilityCard: React.FC<{ item: CapabilityItem; type: 'strength' | 'weakness' }> = ({ item, type }) => {
  const isStrength = type === 'strength';
  
  // Adjusted for new background
  const containerClass = `p-4 rounded-xl border border-white/50 border-l-[6px] bg-white/60 backdrop-blur-md relative overflow-hidden group hover:bg-white/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${isStrength ? 'border-l-emerald-500' : 'border-l-orange-500'}`;
  
  const iconBg = isStrength ? 'bg-emerald-100' : 'bg-orange-100';
  const iconColor = isStrength ? 'text-emerald-600' : 'text-orange-600';
  const titleColor = 'text-gray-900'; 

  return (
    <motion.div 
      variants={itemVariants}
      className={containerClass}
    >
      <div className="flex items-start gap-4">
        <div className={`mt-1 p-2.5 rounded-xl ${iconBg} ${iconColor} shadow-sm flex-shrink-0`}>
          <item.icon size={22} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={`text-lg font-bold ${titleColor} mb-1`}>{item.title}</h4>
          <p className="text-sm text-gray-700 leading-relaxed mb-3 font-medium">{item.desc}</p>
          
          {item.example && (
            <div className="bg-white/60 rounded-lg p-2.5 text-xs md:text-sm text-gray-700 border border-black/5 flex gap-2 items-start">
              <span className={`font-bold uppercase text-[10px] tracking-wider mt-0.5 shrink-0 ${isStrength ? 'text-emerald-600' : 'text-orange-600'}`}>Example</span>
              <span className="italic opacity-90">{item.example}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const AiCapabilitiesComparisonSlide: React.FC = () => {
  return (
    <motion.div 
      className="w-full max-w-6xl mx-auto flex flex-col"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <div className="text-center mb-8 pt-2">
         <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 pb-2">
           AI的能力边界
         </h2>
         <p className="text-base md:text-xl text-gray-600 mt-2 font-medium">了解它擅长什么，不擅长什么，才能更好地使用它</p>
      </div>

      {/* Columns Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 pb-12">
        
        {/* Left Column: Strengths */}
        <div className="flex flex-col gap-4">
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-2 sticky top-0 bg-white/80 backdrop-blur-xl p-3 rounded-xl z-10 border border-emerald-100 shadow-sm">
            <CheckCircle2 className="text-emerald-500 w-6 h-6" strokeWidth={2.5} />
            <h3 className="text-xl font-bold text-emerald-800">AI 擅长的</h3>
          </motion.div>
          
          <div className="flex flex-col gap-4">
            {strengths.map((item, idx) => (
              <CapabilityCard key={idx} item={item} type="strength" />
            ))}
          </div>
        </div>

        {/* Right Column: Weaknesses */}
        <div className="flex flex-col gap-4">
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-2 sticky top-0 bg-white/80 backdrop-blur-xl p-3 rounded-xl z-10 border border-orange-100 shadow-sm">
            <XCircle className="text-orange-500 w-6 h-6" strokeWidth={2.5} />
            <h3 className="text-xl font-bold text-orange-800">AI 不擅长的</h3>
          </motion.div>

          <div className="flex flex-col gap-4">
            {weaknesses.map((item, idx) => (
              <CapabilityCard key={idx} item={item} type="weakness" />
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default AiCapabilitiesComparisonSlide;