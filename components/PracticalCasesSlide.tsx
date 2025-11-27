
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ExternalLink, Wrench, Youtube, BookOpen, Video, PenTool, MonitorPlay, Smartphone } from 'lucide-react';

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
    name: '秋葉aaaki', 
    url: 'https://space.bilibili.com/12566101/upload/video', 
    desc: 'AI绘图领域的“祖师爷”，本地部署、模型训练都离不开他的启动器和教程', 
    icon: MonitorPlay 
  },
  { 
    name: 'Nenly同学', 
    url: 'https://space.bilibili.com/1814756990/upload/video', 
    desc: 'ComfyUI与WebUI的全方面课程，逻辑清晰，是网上介绍比较全面且好理解的', 
    icon: Video 
  },
  { 
    name: '秋芝2046', 
    url: 'https://space.bilibili.com/385670211/upload/video', 
    desc: '实时测试最新的AI技术，分享前沿AI案例和保姆级实操教程', 
    icon: Youtube 
  },
  { 
    name: 'AI小王子Jay', 
    url: 'https://space.bilibili.com/1018895938', 
    desc: '专注AIGC方向的教程分享，内容硬核且实用', 
    icon: Video 
  },
  { 
    name: '红日映画AIGC', 
    url: 'https://www.xiaohongshu.com/discovery/item/69139a25000000000303ae2e', 
    desc: '分享高质量AIGC商业案例，如相机控制、一致性角色等实测', 
    icon: BookOpen 
  },
  { 
    name: '赛文乔伊', 
    url: 'https://www.xiaohongshu.com/discovery/item/69204f04000000001e030718', 
    desc: '分享AI新技术和测评，深度解析产品爆火背后的底层逻辑', 
    icon: Smartphone 
  },
  { 
    name: '数字游牧人', 
    url: 'https://www.xiaohongshu.com/discovery/item/692428f5000000001e03a8b9', 
    desc: '分享AI实操心得，例如用 Nano Banana 全自动制作顶级 PPT', 
    icon: PenTool 
  },
  { 
    name: '料到Ai', 
    url: 'https://www.xiaohongshu.com/discovery/item/691fab88000000000d03922f', 
    desc: '专注于AIGC小案例分享，紧跟热点工具发布', 
    icon: BookOpen 
  },
];

const PracticalCasesSlide: React.FC = () => {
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
           <motion.div variants={itemVariants} className="bg-rose-100 p-3 rounded-2xl text-rose-600 mb-4">
              <Wrench size={32} />
           </motion.div>
           <motion.h2 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-black text-rose-600 tracking-tighter leading-none mb-2">
             CASE
           </motion.h2>
           <motion.p variants={itemVariants} className="text-xl md:text-2xl font-bold text-gray-800">
             实操案例类
           </motion.p>
           <motion.div variants={itemVariants} className="w-16 h-2 bg-rose-200 mt-6 rounded-full"></motion.div>
           <motion.p variants={itemVariants} className="mt-6 text-gray-500 text-sm leading-relaxed hidden md:block">
             跟着大神学操作。<br/>从B站教程到小红书案例。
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
                  className="bg-white/60 backdrop-blur-sm border border-rose-100 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col gap-2 min-h-[140px]"
                >
                   <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-rose-50 text-rose-600 rounded-lg group-hover:bg-rose-600 group-hover:text-white transition-colors">
                           <tool.icon size={16} />
                        </div>
                        <h3 className="font-bold text-gray-800 text-sm group-hover:text-rose-700 transition-colors">
                          {tool.name}
                        </h3>
                      </div>
                      <ExternalLink size={14} className="text-gray-300 group-hover:text-rose-400" />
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

export default PracticalCasesSlide;
