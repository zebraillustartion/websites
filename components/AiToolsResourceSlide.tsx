
import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { MessageSquareText, Sparkles, Bot, ExternalLink, Globe, Zap, Image, Video, Code, Box } from 'lucide-react';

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

type CategoryKey = 'LLM' | 'AIGC' | 'Agent';

interface ToolData {
  name: string;
  url: string;
  desc: string;
  icon?: React.ElementType;
}

interface CategoryData {
  id: CategoryKey;
  label: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  border: string;
  tools: ToolData[];
}

const categories: CategoryData[] = [
  {
    id: 'LLM',
    label: 'LLM',
    subtitle: '大语言模型',
    icon: MessageSquareText,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    tools: [
      { name: 'Google·Gemini', url: 'https://gemini.google.com/', desc: '3.0目前世界级sota断层领先第一，多模态，高执行', icon: Sparkles },
      { name: 'OpenAI·ChatGPT', url: 'https://chat.openai.com', desc: '综合能力强大，在创意写作、编程、逻辑推理等方面表现均衡，语音交互体验流畅自然', icon: Zap },
      { name: 'Anthropic·Claude', url: 'https://claude.ai', desc: '思维链清晰，复杂推理能力强，擅长编程，非常反华，国内很难用到', icon: Code },
      { name: 'DeepSeek', url: 'https://chat.deepseek.com', desc: '国内小成本训练出强能力的大模型，惊艳世界', icon: Bot },
      { name: '字节·豆包', url: 'https://www.doubao.com/', desc: '集合了很多功能，简单操作易上手，内置可生图可生视频', icon: Globe },
      { name: '阿里·通义千问', url: 'https://tongyi.aliyun.com', desc: '中文理解能力全球领先，全方位开源，国产大模型中目前能力最好的', icon: Globe },
      { name: '腾讯·元宝', url: 'https://yuanbao.tencent.com', desc: '与腾讯系产品（微信、企业微信）融合度高', icon: Globe },
      { name: 'Kimi', url: 'https://kimi.moonshot.cn', desc: '超长上下文处理（可达200万token），擅长处理长文档、论文', icon: Globe },
      { name: '百度·文心一言', url: 'https://yiyan.baidu.com', desc: '中文理解和生成优化良好，深谙中国文化', icon: Globe },
      { name: '智谱·智谱清言', url: 'https://chatglm.cn', desc: '基于清华技术，开源透明', icon: Globe },
      { name: 'Grok', url: 'https://grok.com/', desc: '实时信息获取能力强，功能丰富，可生图', icon: Zap },
      { name: 'Perplexity AI', url: 'https://www.perplexity.ai/', desc: '回答附带信息来源引用，适合研究与事实核查，内置金融新闻，适合金融会炒股', icon: Globe },
      { name: 'LLM Arena', url: 'https://lmarena.ai/', desc: '大语言竞技场，集合超多模型，可以比拼模型能力，开源透明免费使用', icon: Globe },
    ]
  },
  {
    id: 'AIGC',
    label: 'AIGC',
    subtitle: '内容生成',
    icon: Image,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    tools: [
      { name: 'Midjourney', url: 'https://www.midjourney.com/', desc: '审美非常好的生图平台（感觉目前还是审美最好的）', icon: Image },
      { name: '即梦', url: 'https://jimeng.jianying.com/ai-tool/home/', desc: '字节旗下，生图生视频都不错，4.0模型支持一流图像编辑，视频支持首尾帧、智能多帧。', icon: Video },
      { name: 'Liblib', url: 'https://www.liblib.art/', desc: '集成了Web UI，ComfyUI等功能，汇集了超多模型的平台', icon: Image },
      { name: 'Running Hub', url: 'https://www.runninghub.cn/', desc: '和Lib相似的云平台，更侧重Comfy UI', icon: Image },
      { name: 'Sora', url: 'https://sora.chatgpt.com/explore', desc: 'OpenAI旗下生视频平台，超高人物一致性和准确物理空间理解', icon: Video },
      { name: 'Vidu', url: 'https://www.vidu.cn/create', desc: '清华+生数科技，支持参考生视频，智能多帧升级为10帧，做动画生动', icon: Video },
      { name: '可灵', url: 'https://app.klingai.com/', desc: '快手旗下，可生图生视频，生视频质量很高', icon: Video },
      { name: '海螺', url: 'https://hailuoai.com/', desc: '可生图生视频，新上线Agent模式，从生图到生视频再剪辑一气呵成', icon: Video },
      { name: 'Veo', url: 'https://deepmind.google/models/veo/', desc: '谷歌旗下视频生成模型，支持声音和画面同步生成', icon: Video },
      { name: 'Runway', url: 'https://runwayml.com/', desc: '将AI视频生成与高级编辑工具（如背景移除、慢动作）深度集成', icon: Video },
      { name: '通义万相', url: 'https://tongyi.aliyun.com/wan/', desc: '阿里旗下图像(千问)/视频(Wan)生成，开源透明，社群生态强', icon: Image },
      { name: '腾讯混元', url: 'https://hunyuan.tencent.com/', desc: '生图生视频都不在话下，最出彩的是其生成3D模型的能力', icon: Box },
      { name: '拍我 (Pai)', url: 'https://pai.video/home', desc: '初创公司产品，在产品化和工具创新方面表现突出，模型排名靠前', icon: Video },
      { name: 'Canva 可画', url: 'https://www.canva.com/zh_cn/', desc: '功能强大方便的设计软件，内置AI抠图、AI生成设计等功能', icon: Image },
      { name: 'ComfyUI', url: 'https://www.comfy.org/zh-cn/', desc: '可以调动超多模型的自定义工作流UI，支持本地安装和线上使用', icon: Zap },
      { name: 'Marble World', url: 'https://marble.worldlabs.ai/', desc: '李飞飞博士带领研究的世界模型，可以生成可交互的3D空间', icon: Box },
    ]
  },
  {
    id: 'Agent',
    label: 'Agent',
    subtitle: '智能体',
    icon: Bot,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    tools: [
      { name: 'Gemini 3.0 Build', url: 'https://aistudio.google.com/apps', desc: '一句话搭建App，成功率高审美好，2025地表最强Agent。支持本地和云部署。', icon: Zap },
      { name: '灵光 App', url: 'https://www.lingguang.com/chat', desc: '阿里旗下超强Agent，一句话搭建App，支持手机端', icon: Zap },
      { name: 'LoveArt', url: 'https://www.lovart.ai/zh', desc: '很好用的AI设计代理，可以一句话帮你做设计，集合了超多模型和功能', icon: Image },
      { name: 'Coze 扣子', url: 'https://space.coze.cn/', desc: '字节旗下AI Agent平台，可以自己搭建智能体，简单好上手', icon: Bot },
      { name: 'Manus', url: 'https://manus.im/', desc: 'Agent中的先行者，现在也可以直接作为插件安装到谷歌浏览器上', icon: Globe },
      { name: 'Cursor', url: 'https://cursor.com/cn', desc: '很强的写代码Agent，已经在编程工作者中被广泛使用', icon: Code },
    ]
  }
];

const AiToolsResourceSlide: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CategoryKey>('LLM');

  const currentCategory = categories.find(c => c.id === activeTab) || categories[0];

  return (
    <motion.div
      className="w-full max-w-7xl mx-auto flex flex-col gap-4 px-2 md:px-0 py-2 h-full"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Navigation Tabs - Now Topmost element with minimal padding */}
      <motion.div variants={itemVariants} className="flex gap-3 md:gap-4 justify-center flex-shrink-0 pt-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`flex flex-col md:flex-row items-center gap-2 md:gap-3 px-4 py-2 md:px-6 md:py-3 rounded-2xl transition-all duration-300 border min-w-[90px] md:min-w-[160px] ${
              activeTab === cat.id
                ? `bg-white ${cat.border} shadow-lg scale-105 z-10`
                : 'bg-white/40 border-transparent hover:bg-white/60 text-gray-500 hover:scale-105'
            }`}
          >
            <div className={`p-1.5 md:p-2 rounded-full ${activeTab === cat.id ? cat.bg : 'bg-gray-100'} ${activeTab === cat.id ? cat.color : 'text-gray-400'}`}>
              <cat.icon size={18} className="md:w-5 md:h-5" />
            </div>
            <div className="text-center md:text-left">
              <span className={`block font-black text-sm md:text-lg ${activeTab === cat.id ? 'text-gray-800' : 'text-gray-500'}`}>
                {cat.label}
              </span>
              <span className="text-[10px] md:text-xs text-gray-400 hidden md:block">{cat.subtitle}</span>
            </div>
          </button>
        ))}
      </motion.div>

      {/* 2. Content Area (Scrollable) - Maximize remaining space */}
      <div className="flex-1 relative min-h-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 overflow-y-auto pr-2 pb-20 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent"
          >
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 pt-1">
                {currentCategory.tools.map((tool, idx) => (
                  <a 
                    key={idx} 
                    href={tool.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`block bg-white/60 backdrop-blur-sm border border-white/80 rounded-xl p-4 md:p-5 hover:bg-white hover:shadow-md transition-all duration-200 group relative overflow-hidden`}
                  >
                     <div className={`absolute top-0 left-0 w-1 h-full ${currentCategory.bg.replace('bg-', 'bg-gradient-to-b from-').replace('-50', '-400')} to-transparent opacity-50`}></div>
                     
                     <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                           {tool.icon && <tool.icon size={18} className={`${currentCategory.color} opacity-70`} />}
                           <h3 className="font-bold text-gray-800 text-base md:text-lg group-hover:text-blue-600 transition-colors">
                             {tool.name}
                           </h3>
                        </div>
                        <ExternalLink size={16} className="text-gray-300 group-hover:text-blue-400" />
                     </div>
                     
                     <p className="text-sm text-gray-600 leading-relaxed font-medium">
                       {tool.desc}
                     </p>
                  </a>
                ))}
             </div>
             
             {/* Bottom Spacer */}
             <div className="h-10"></div>
          </motion.div>
        </AnimatePresence>
      </div>

    </motion.div>
  );
};

export default AiToolsResourceSlide;
