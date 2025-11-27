
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ExternalLink, Newspaper, TrendingUp, Github, List, Rss, Radio } from 'lucide-react';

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
    name: 'The Rundown AI', 
    url: 'https://www.therundown.ai/', 
    desc: '每日推送AI市场新闻，工作案例和AI小工具，信息质量极高', 
    icon: Newspaper 
  },
  { 
    name: 'AI产品榜单', 
    url: 'https://www.aicpb.com/news', 
    desc: '推送每日AI早报，每月更新AI产品榜单，快速了解国内市场动态', 
    icon: TrendingUp 
  },
  { 
    name: 'Awesome AI Tools', 
    url: 'https://github.com/mahseema/awesome-ai-tools?tab=readme-ov-file#image', 
    desc: 'GitHub 上超全超详细的AI信息大目录，开发者必看', 
    icon: Github 
  },
  { 
    name: 'AI产品大合集', 
    url: 'https://www.aigc.cn/#term-2494', 
    desc: '分类详尽的AI产品集合索引，找工具很方便', 
    icon: List 
  },
  { 
    name: 'AI产品君 (小红书)', 
    url: 'http://xhslink.com/o/847SpZRvBQO', 
    desc: '每周更新一周AI大事，盘点行业动态，适合快速浏览', 
    icon: Rss 
  },
];

const NewsResourcesSlide: React.FC = () => {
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
           <motion.div variants={itemVariants} className="bg-orange-100 p-3 rounded-2xl text-orange-600 mb-4">
              <Radio size={32} />
           </motion.div>
           <motion.h2 variants={itemVariants} className="text-6xl md:text-8xl font-black text-orange-600 tracking-tighter leading-none mb-2">
             NEWS
           </motion.h2>
           <motion.p variants={itemVariants} className="text-xl md:text-2xl font-bold text-gray-800">
             新闻信息类
           </motion.p>
           <motion.div variants={itemVariants} className="w-16 h-2 bg-orange-200 mt-6 rounded-full"></motion.div>
           <motion.p variants={itemVariants} className="mt-6 text-gray-500 text-sm leading-relaxed hidden md:block">
             建立你的信息矩阵。<br/>保持对前沿技术的敏感度。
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
                  className="bg-white/60 backdrop-blur-sm border border-orange-100 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col gap-2 min-h-[140px]"
                >
                   <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-orange-50 text-orange-600 rounded-lg group-hover:bg-orange-600 group-hover:text-white transition-colors">
                           <tool.icon size={16} />
                        </div>
                        <h3 className="font-bold text-gray-800 text-sm group-hover:text-orange-700 transition-colors">
                          {tool.name}
                        </h3>
                      </div>
                      <ExternalLink size={14} className="text-gray-300 group-hover:text-orange-400" />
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

export default NewsResourcesSlide;
