import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Image, Film, Music, Box, Sparkles, Play } from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

const AigcIntroductionSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-8 md:gap-12 px-2 md:px-0 h-full justify-center py-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header & Definition */}
      <motion.div variants={itemVariants} className="text-center space-y-4">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-gray-800 mb-2">
          <span className="text-purple-600">AIGC</span> 全称 (AI-Generated Content)
        </h2>
        <h3 className="text-xl md:text-3xl font-bold text-gray-600">
          AI生成内容
        </h3>
        
        {/* Contrast with LLM */}
        <div className="max-w-3xl mx-auto mt-6 p-4 bg-white/40 backdrop-blur-md rounded-2xl border border-white/60 shadow-sm">
           <p className="text-base md:text-xl text-gray-700 leading-relaxed">
             如果说 <span className="font-bold text-blue-600">LLM</span> 主要处理的是<span className="border-b-2 border-blue-200">语言逻辑</span>，<br className="md:hidden" />
             那么 <span className="font-bold text-purple-600">AIGC</span> 则涵盖了语言之外的<span className="border-b-2 border-purple-200">感官世界</span>。
           </p>
           <p className="text-sm md:text-base text-gray-500 mt-2">
             它包含了我们现在看到的全部 AI视频、图像、音频、3D模型 等等。
           </p>
        </div>
      </motion.div>

      {/* 2. Media Placeholders (The 3 Cards) */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* =========================================================================================
            CARD 1: AI IMAGE (图片)
           ========================================================================================= */}
        <div className="group relative aspect-[4/3] md:aspect-square rounded-2xl overflow-hidden bg-gray-100 border border-purple-100 shadow-md hover:shadow-xl transition-all duration-300">
           
           {/* [替换指南]: 将下方 src="" 中的链接换成你自己的图片链接 */}
           <img 
             src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop" 
             alt="AI Art Example"
             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
           />

           {/* Label Overlay */}
           <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 md:p-6 flex items-end justify-between">
              <div className="text-white">
                <div className="flex items-center gap-2 mb-1">
                   <Image size={18} className="text-purple-300" />
                   <span className="font-bold text-lg">AI 图像</span>
                </div>
                <p className="text-xs text-white/70">Midjourney / Stable Diffusion</p>
              </div>
           </div>
        </div>


        {/* =========================================================================================
            CARD 2: AI VIDEO (视频)
           ========================================================================================= */}
        <div className="group relative aspect-[4/3] md:aspect-square rounded-2xl overflow-hidden bg-gray-100 border border-indigo-100 shadow-md hover:shadow-xl transition-all duration-300">
           
           {/* [替换指南 - 方案A: 使用图片代表视频] */}
           <img 
             src="https://images.unsplash.com/photo-1618172193763-c511deb635ca?q=80&w=1000&auto=format&fit=crop" 
             alt="AI Video Example"
             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
           />
           
           {/* Play Button Overlay (Visual only) */}
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-14 h-14 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition-transform">
                 <Play size={24} className="text-white fill-white ml-1" />
              </div>
           </div>

           {/* [替换指南 - 方案B: 真的嵌入视频]
               如果你有 mp4 链接，把上面的 <img ... /> 和 Play Button 删掉，
               取消下面这段代码的注释:
               
               <video 
                 src="你的视频链接.mp4" 
                 autoPlay 
                 loop 
                 muted 
                 playsInline
                 className="w-full h-full object-cover" 
               />
           */}

           {/* Label Overlay */}
           <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 md:p-6 flex items-end justify-between">
              <div className="text-white">
                <div className="flex items-center gap-2 mb-1">
                   <Film size={18} className="text-indigo-300" />
                   <span className="font-bold text-lg">AI 视频</span>
                </div>
                <p className="text-xs text-white/70">Sora / Runway / Kling</p>
              </div>
           </div>
        </div>


        {/* =========================================================================================
            CARD 3: AUDIO / 3D (音频或模型)
           ========================================================================================= */}
        <div className="group relative aspect-[4/3] md:aspect-square rounded-2xl overflow-hidden bg-gray-100 border border-orange-100 shadow-md hover:shadow-xl transition-all duration-300">
           
           {/* [替换指南]: 将下方 src="" 中的链接换成你自己的图片链接 */}
           <img 
             src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop" 
             alt="AI 3D/Audio Example"
             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
           />

           {/* Label Overlay */}
           <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 md:p-6 flex items-end justify-between">
              <div className="text-white">
                <div className="flex items-center gap-2 mb-1">
                   <div className="flex gap-1">
                     <Music size={18} className="text-orange-300" />
                     <Box size={18} className="text-orange-300" />
                   </div>
                   <span className="font-bold text-lg">音频 / 3D</span>
                </div>
                <p className="text-xs text-white/70">Suno / Tripo / Rodin</p>
              </div>
           </div>
        </div>

      </motion.div>

      {/* 3. Footer Insight Text */}
      <motion.div 
        variants={itemVariants} 
        className="bg-white/60 backdrop-blur-md border-l-4 border-purple-500 p-6 md:p-8 rounded-r-xl shadow-sm mt-4"
      >
        <div className="flex gap-4 items-start">
           <div className="mt-1 flex-shrink-0 p-2 bg-purple-100 rounded-lg text-purple-600">
             <Sparkles size={24} />
           </div>
           <div className="space-y-3">
             <p className="text-lg md:text-xl text-gray-800 font-medium leading-relaxed">
               AIGC内容是现在AI生成中目前<span className="text-purple-600 font-bold text-xl md:text-2xl px-1">转化率最高</span>的一个。
             </p>
             <p className="text-base md:text-lg text-gray-600 leading-relaxed">
               因为互联网上大量的素材让技术快速迭代。<br className="hidden md:block"/>
               用AI进行<span className="font-bold text-gray-800">专业生产的辅助</span>也是越来也清晰的发展趋势。
             </p>
           </div>
        </div>
      </motion.div>

    </motion.div>
  );
};

export default AigcIntroductionSlide;