
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ExternalLink, MessageSquareText, Zap, Globe, Bot, Sparkles, Code, Cpu } from 'lucide-react';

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
    name: 'Google·Gemini', 
    url: 'https://gemini.google.com/', 
    desc: '3.0目前世界级SOTA断层领先第一，多模态，高执行力', 
    icon: Sparkles 
  },
  { 
    name: 'OpenAI·ChatGPT', 
    url: 'https://chat.openai.com', 
    desc: '综合能力强大，在创意写作、编程、逻辑推理等方面表现均衡', 
    icon: Zap 
  },
  { 
    name: 'DeepSeek', 
    url: 'https://chat.deepseek.com', 
    desc: '国内小成本训练出强能力的大模型，惊艳世界', 
    icon: Bot 
  },
  { 
    name: 'Anthropic·Claude', 
    url: 'https://claude.ai', 
    desc: '思维链清晰，复杂推理能力强，擅长编程，国内很难用到', 
    icon: Code 
  },
  { 
    name: '字节·豆包', 
    url: 'https://www.doubao.com/', 
    desc: '集合了很多功能，简单操作易上手，内置可生图可生视频', 
    icon: Globe 
  },
  { 
    name: '阿里·通义千问', 
    url: 'https://tongyi.aliyun.com', 
    desc: '中文理解能力全球领先，全方位开源，国产大模型中目前能力最好的', 
    icon: Globe 
  },
  { 
    name: '腾讯·元宝', 
    url: 'https://yuanbao.tencent.com', 
    desc: '与腾讯系产品（微信、企业微信）融合度高，生态联动强', 
    icon: Globe 
  },
  { 
    name: 'Kimi', 
    url: 'https://kimi.moonshot.cn', 
    desc: '超长上下文处理（可达200万token），擅长处理长文档、论文', 
    icon: Globe 
  },
  { 
    name: '百度·文心一言', 
    url: 'https://yiyan.baidu.com', 
    desc: '中文理解和生成优化良好，深谙中国文化', 
    icon: Globe 
  },
  { 
    name: '智谱·智谱清言', 
    url: 'https://chatglm.cn', 
    desc: '基于清华技术，开源透明，学术积淀深厚', 
    icon: Globe 
  },
  { 
    name: 'Grok', 
    url: 'https://grok.com/', 
    desc: '实时信息获取能力强，功能丰富，可生图', 
    icon: Cpu 
  },
  { 
    name: 'Perplexity AI', 
    url: 'https://www.perplexity.ai/', 
    desc: '回答附带信息来源引用，适合研究与事实核查，内置金融新闻', 
    icon: Globe 
  },
  { 
    name: 'LLM Arena', 
    url: 'https://lmarena.ai/', 
    desc: '大语言竞技场，集合超多模型，可以比拼模型能力，免费使用', 
    icon: Zap 
  },
];

const LlmToolsSlide: React.FC = () => {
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
           <motion.div variants={itemVariants} className="bg-blue-100 p-3 rounded-2xl text-blue-600 mb-4">
              <MessageSquareText size={32} />
           </motion.div>
           <motion.h2 variants={itemVariants} className="text-6xl md:text-8xl font-black text-blue-600 tracking-tighter leading-none mb-2">
             LLM
           </motion.h2>
           <motion.p variants={itemVariants} className="text-xl md:text-2xl font-bold text-gray-800">
             大语言模型
           </motion.p>
           <motion.div variants={itemVariants} className="w-16 h-2 bg-blue-200 mt-6 rounded-full"></motion.div>
           <motion.p variants={itemVariants} className="mt-6 text-gray-500 text-sm leading-relaxed hidden md:block">
             这里汇集了目前全球最顶尖的语言模型。<br/>点击卡片直接跳转使用。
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
                  className="bg-white/60 backdrop-blur-sm border border-blue-100 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col gap-2 min-h-[140px]"
                >
                   <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                           <tool.icon size={16} />
                        </div>
                        <h3 className="font-bold text-gray-800 text-sm group-hover:text-blue-700 transition-colors">
                          {tool.name}
                        </h3>
                      </div>
                      <ExternalLink size={14} className="text-gray-300 group-hover:text-blue-400" />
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

export default LlmToolsSlide;
