
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ExternalLink, Telescope, BookOpen, Youtube, TrendingUp, GraduationCap, Cpu, Lightbulb } from 'lucide-react';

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

const tools = [
  { 
    name: '机器坏人 (Bad Robot)', 
    url: 'https://www.xiaohongshu.com/discovery/item/69203ac8000000001e00ba03', 
    desc: 'AI知识科普和洞察，做的非常简单易懂，强烈推荐', 
    icon: Lightbulb 
  },
  { 
    name: '晓辉博士', 
    url: 'https://www.xiaohongshu.com/discovery/item/691dce14000000000d0380a6', 
    desc: '分享AI技术和市场洞见，深度解析大模型能力', 
    icon: GraduationCap 
  },
  { 
    name: '硅谷101', 
    url: 'https://space.bilibili.com/508452265', 
    desc: '实时深度洞察最新AI技术，对话大厂员工或创业者，侧重商业视角', 
    icon: Youtube 
  },
  { 
    name: 'Wisky', 
    url: 'https://www.xiaohongshu.com/discovery/item/69071fd5000000000700debd', 
    desc: '分享关于AI市场的独到洞见，探讨AI产品的上限与边界', 
    icon: TrendingUp 
  },
  { 
    name: '每日ComputerScience', 
    url: 'https://www.xiaohongshu.com/discovery/item/691e5d4f000000001f00f271', 
    desc: '分享AI技术领域学术前沿的探索和洞见，关注自进化智能体等话题', 
    icon: Cpu 
  },
  { 
    name: '大模型玩家', 
    url: 'https://www.xiaohongshu.com/discovery/item/68f8a9a50000000004023f50', 
    desc: '专注于大模型技术和原理的硬核科普', 
    icon: BookOpen 
  },
];

const InsightResourcesSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-7xl mx-auto px-4 md:px-0 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex flex-col md:flex-row gap-8 md:gap-12">
        
        {/* Left Side: Sticky Title */}
        <div className="md:w-1/4 md:sticky md:top-20 md:self-start flex flex-col items-start text-left">
           <motion.div variants={itemVariants} className="bg-teal-100 p-3 rounded-2xl text-teal-600 mb-4">
              <Telescope size={32} />
           </motion.div>
           <motion.h2 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-black text-teal-600 tracking-tighter leading-none mb-2">
             INSIGHT
           </motion.h2>
           <motion.p variants={itemVariants} className="text-xl md:text-2xl font-bold text-gray-800">
             洞察展望类
           </motion.p>
           <motion.div variants={itemVariants} className="w-16 h-2 bg-teal-200 mt-6 rounded-full"></motion.div>
           <motion.p variants={itemVariants} className="mt-6 text-gray-500 text-sm leading-relaxed hidden md:block">
             看清未来方向。<br/>理解技术本质与商业逻辑。
           </motion.p>
        </div>

        {/* Right Side: Tools Grid */}
        <div className="flex-1">
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tools.map((tool, idx) => (
                <motion.a
                  key={idx}
                  variants={itemVariants}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/60 backdrop-blur-sm border border-teal-100 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col gap-2 min-h-[140px]"
                >
                   <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-teal-50 text-teal-600 rounded-lg group-hover:bg-teal-600 group-hover:text-white transition-colors">
                           <tool.icon size={16} />
                        </div>
                        <h3 className="font-bold text-gray-800 text-sm group-hover:text-teal-700 transition-colors">
                          {tool.name}
                        </h3>
                      </div>
                      <ExternalLink size={14} className="text-gray-300 group-hover:text-teal-400" />
                   </div>
                   
                   <p className="text-xs text-gray-600 leading-relaxed mt-1 flex-1">
                     {tool.desc}
                   </p>
                </motion.a>
              ))}
           </div>
        </div>

      </div>
    </motion.div>
  );
};

export default InsightResourcesSlide;
