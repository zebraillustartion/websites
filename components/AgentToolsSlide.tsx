
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ExternalLink, Bot, Smartphone, Palette, Puzzle, Globe, Code, Hammer } from 'lucide-react';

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
    name: 'Gemini 3.0 Build', 
    url: 'https://aistudio.google.com/apps', 
    desc: '一句话搭建App，成功率高审美好，2025地表最强Agent。支持本地和云部署。', 
    icon: Hammer 
  },
  { 
    name: '灵光 (Lingguang)', 
    url: 'https://www.lingguang.com/chat', 
    desc: '阿里旗下的超强Agent，一句话搭建App，支持手机端体验', 
    icon: Smartphone 
  },
  { 
    name: 'LoveArt', 
    url: 'https://www.lovart.ai/zh', 
    desc: '很好用的AI设计代理，可以一句话帮你做设计，集合了超多模型和功能', 
    icon: Palette 
  },
  { 
    name: '扣子 (Coze)', 
    url: 'https://space.coze.cn/', 
    desc: '字节旗下的AI Agent平台，可以零代码自己搭建智能体，简单好上手', 
    icon: Puzzle 
  },
  { 
    name: 'Manus', 
    url: 'https://manus.im/', 
    desc: 'Agent中的先行者，现在也可以直接作为插件安装到谷歌浏览器上协助工作', 
    icon: Globe 
  },
  { 
    name: 'Cursor', 
    url: 'https://cursor.com/cn', 
    desc: '非常强的写代码Agent，已经在编程工作者中被广泛使用，大幅提升效率', 
    icon: Code 
  },
];

const AgentToolsSlide: React.FC = () => {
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
           <motion.div variants={itemVariants} className="bg-emerald-100 p-3 rounded-2xl text-emerald-600 mb-4">
              <Bot size={32} />
           </motion.div>
           <motion.h2 variants={itemVariants} className="text-6xl md:text-8xl font-black text-emerald-600 tracking-tighter leading-none mb-2">
             Agent
           </motion.h2>
           <motion.p variants={itemVariants} className="text-xl md:text-2xl font-bold text-gray-800">
             智能体工具
           </motion.p>
           <motion.div variants={itemVariants} className="w-16 h-2 bg-emerald-200 mt-6 rounded-full"></motion.div>
           <motion.p variants={itemVariants} className="mt-6 text-gray-500 text-sm leading-relaxed hidden md:block">
             自主理解、自主规划、自主执行。<br/>点击卡片直接跳转使用。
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
                  className="bg-white/60 backdrop-blur-sm border border-emerald-100 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col gap-2 min-h-[140px]"
                >
                   <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                           <tool.icon size={16} />
                        </div>
                        <h3 className="font-bold text-gray-800 text-sm group-hover:text-emerald-700 transition-colors">
                          {tool.name}
                        </h3>
                      </div>
                      <ExternalLink size={14} className="text-gray-300 group-hover:text-emerald-400" />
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

export default AgentToolsSlide;
