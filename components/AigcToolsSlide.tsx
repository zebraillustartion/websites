
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ExternalLink, Image, Video, Box, Sparkles, Zap, Palette, Layers, Wand2 } from 'lucide-react';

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
    name: 'Midjourney', 
    url: 'https://www.midjourney.com/', 
    desc: '审美非常好的生图平台（目前公认审美最佳），适合高质量艺术创作', 
    icon: Palette 
  },
  { 
    name: '即梦 (Jimeng)', 
    url: 'https://jimeng.jianying.com/ai-tool/home/', 
    desc: '字节旗下，生图生视频俱佳。4.0模型支持一流图像编辑，视频支持首尾帧控制', 
    icon: Wand2 
  },
  { 
    name: 'Sora', 
    url: 'https://sora.chatgpt.com/explore', 
    desc: 'OpenAI旗下生视频平台，凭借超高的人物一致性和准确的物理空间理解著称', 
    icon: Video 
  },
  { 
    name: 'Liblib', 
    url: 'https://www.liblib.art/', 
    desc: '集成了Web UI，ComfyUI等功能，汇集了超多模型的国内模型分享平台', 
    icon: Layers 
  },
  { 
    name: 'Running Hub', 
    url: 'https://www.runninghub.cn/', 
    desc: '和Lib相似的云平台，更侧重云端运行 ComfyUI 工作流', 
    icon: Zap 
  },
  { 
    name: 'Vidu', 
    url: 'https://www.vidu.cn/create', 
    desc: '清华+生数科技，支持参考生视频，智能多帧升级为10帧，动画生成非常生动', 
    icon: Video 
  },
  { 
    name: '可灵 (Kling)', 
    url: 'https://app.klingai.com/', 
    desc: '快手旗下AIGC平台，可生图生视频，视频生成质量极高', 
    icon: Video 
  },
  { 
    name: '海螺 (Hailuo)', 
    url: 'https://hailuoai.com/', 
    desc: '新上线Agent模式，从生图到生视频再剪辑一气呵成，流程顺畅', 
    icon: Video 
  },
  { 
    name: 'Veo', 
    url: 'https://deepmind.google/models/veo/', 
    desc: '谷歌旗下视频生成模型，支持声音和画面同步生成', 
    icon: Video 
  },
  { 
    name: 'Runway', 
    url: 'https://runwayml.com/', 
    desc: '老牌强者，将AI视频生成与高级编辑工具（如背景移除、慢动作）深度集成', 
    icon: Video 
  },
  { 
    name: '通义万相', 
    url: 'https://tongyi.aliyun.com/wan/', 
    desc: '阿里旗下图像(千问)/视频(Wan)生成，开源透明，社群生态强', 
    icon: Image 
  },
  { 
    name: '腾讯混元', 
    url: 'https://hunyuan.tencent.com/', 
    desc: '生图生视频都可以，最出彩的是其生成3D模型的能力是行业佼佼者', 
    icon: Box 
  },
  { 
    name: '拍我 (Pai)', 
    url: 'https://pai.video/home', 
    desc: '初创公司的AI视频生成平台，在产品化和工具创新方面表现突出，模型排名靠前', 
    icon: Video 
  },
  { 
    name: 'Canva 可画', 
    url: 'https://www.canva.com/zh_cn/', 
    desc: '功能强大的设计软件，内置AI抠图、AI生成设计等功能，适合非设计师', 
    icon: Palette 
  },
  { 
    name: 'ComfyUI', 
    url: 'https://www.comfy.org/zh-cn/', 
    desc: '基于节点的可视化工作流UI，可调动超多模型，支持本地和云端', 
    icon: Zap 
  },
  { 
    name: 'Marble World', 
    url: 'https://marble.worldlabs.ai/', 
    desc: '李飞飞博士带领研究的世界模型，可以生成可交互的3D空间', 
    icon: Box 
  },
];

const AigcToolsSlide: React.FC = () => {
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
           <motion.div variants={itemVariants} className="bg-purple-100 p-3 rounded-2xl text-purple-600 mb-4">
              <Sparkles size={32} />
           </motion.div>
           <motion.h2 variants={itemVariants} className="text-6xl md:text-8xl font-black text-purple-600 tracking-tighter leading-none mb-2">
             AIGC
           </motion.h2>
           <motion.p variants={itemVariants} className="text-xl md:text-2xl font-bold text-gray-800">
             内容生成工具
           </motion.p>
           <motion.div variants={itemVariants} className="w-16 h-2 bg-purple-200 mt-6 rounded-full"></motion.div>
           <motion.p variants={itemVariants} className="mt-6 text-gray-500 text-sm leading-relaxed hidden md:block">
             从图像到视频，从3D到工作流。<br/>点击卡片直接跳转使用。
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
                  className="bg-white/60 backdrop-blur-sm border border-purple-100 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col gap-2 min-h-[140px]"
                >
                   <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors">
                           <tool.icon size={16} />
                        </div>
                        <h3 className="font-bold text-gray-800 text-sm group-hover:text-purple-700 transition-colors">
                          {tool.name}
                        </h3>
                      </div>
                      <ExternalLink size={14} className="text-gray-300 group-hover:text-purple-400" />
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

export default AigcToolsSlide;
