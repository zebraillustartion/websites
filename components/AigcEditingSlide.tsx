import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Wand2, Layers, Scissors, Palette, Lightbulb } from 'lucide-react';

// =========================================================================================
// ⬇️⬇️⬇️ 【请在这里替换图片链接】 ⬇️⬇️⬇️
// 只需要修改引号内的内容即可
// =========================================================================================

// 卡片1：换装效果图片链接
const IMAGE_1_OUTFIT_CHANGE = "https://i.pinimg.com/736x/4e/3d/2c/4e3d2c26c9fe39f7e33569089f1c61e1.jpg";

// 卡片2：连续帧效果图片链接
const IMAGE_2_SEQUENCE = "https://i.pinimg.com/736x/1d/b4/e6/1db4e6424c60015fb1dc53449273dbb7.jpg";

// =========================================================================================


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

const AigcEditingSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-6xl mx-auto flex flex-col gap-8 md:gap-12 px-2 md:px-0 h-full justify-center py-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Title & Context */}
      <motion.div variants={itemVariants} className="text-center space-y-6">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-light text-gray-800">
          今年AIGC领域的最大突破就是
          <br className="md:hidden" />
          <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 inline-block mt-2 md:mt-0 md:ml-3 transform scale-110">
            编辑模型的持续走强
          </span>
        </h2>

        <div className="max-w-3xl mx-auto bg-white/40 backdrop-blur-sm border border-white/60 p-4 md:p-6 rounded-2xl shadow-sm">
          <p className="text-base md:text-xl text-gray-700 leading-relaxed">
            图片生成领域出现了 
            <span className="font-bold text-indigo-600 mx-1">Kontext</span>、
            谷歌的 <span className="font-bold text-blue-600 mx-1">Nano Banana</span>、
            <span className="font-bold text-purple-600 mx-1">即梦4.0</span> 
            等能力非常强的编辑模型。
          </p>
          <div className="flex justify-center gap-4 mt-3 text-gray-500 text-sm">
             <span className="flex items-center gap-1"><Scissors size={14} /> 局部重绘</span>
             <span className="flex items-center gap-1"><Layers size={14} /> 保持一致性</span>
             <span className="flex items-center gap-1"><Palette size={14} /> 风格迁移</span>
          </div>
        </div>
      </motion.div>

      {/* 2. Visual Cards (Landscape) */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        
        {/* Card 1: Character Outfit Change */}
        <div className="flex flex-col gap-3 group">
          <div className="relative aspect-video bg-gray-100 rounded-2xl overflow-hidden shadow-md border-4 border-white group-hover:shadow-xl transition-shadow duration-300">
            <img 
              src={IMAGE_1_OUTFIT_CHANGE}
              alt="Character Outfit Change"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md text-white px-2 py-1 rounded text-xs font-medium flex items-center gap-1">
               <Wand2 size={12} /> Before / After
            </div>
          </div>
          <p className="text-center text-gray-600 font-medium text-sm md:text-base group-hover:text-purple-600 transition-colors">
            【用即梦给角色换装】
          </p>
        </div>

        {/* Card 2: Continuous Frames */}
        <div className="flex flex-col gap-3 group">
          <div className="relative aspect-video bg-gray-100 rounded-2xl overflow-hidden shadow-md border-4 border-white group-hover:shadow-xl transition-shadow duration-300">
            <img 
              src={IMAGE_2_SEQUENCE}
              alt="Continuous Character Frames"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md text-white px-2 py-1 rounded text-xs font-medium flex items-center gap-1">
               <Layers size={12} /> Sequence
            </div>
          </div>
          <p className="text-center text-gray-600 font-medium text-sm md:text-base group-hover:text-indigo-600 transition-colors">
            【用nano生成角色连续帧】
          </p>
        </div>

      </motion.div>

      {/* 3. Conclusion / Insight (Large Text) */}
      <motion.div 
        variants={itemVariants} 
        className="mt-4 md:mt-8 text-center space-y-6"
      >
        <div className="relative inline-block px-4 md:px-12 py-6 md:py-8 bg-gradient-to-br from-indigo-50/80 to-purple-50/80 border border-indigo-100 rounded-3xl shadow-sm">
          {/* Decorative Quote Icon */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-white p-3 rounded-full shadow-md text-yellow-500">
            <Lightbulb size={32} fill="currentColor" className="opacity-80" />
          </div>

          <p className="text-xl md:text-3xl lg:text-4xl text-gray-800 font-bold leading-tight mb-4 pt-2">
            编辑模型的发展，代表了使用AI创作的
            <br className="md:hidden" />
            <span className="relative inline-block mx-2 text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600 decoration-clone">
               真正可能性
               <svg className="absolute -bottom-2 left-0 w-full h-3 text-orange-300 opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
               </svg>
            </span>
          </p>
          
          <div className="h-px w-32 bg-gray-300 mx-auto my-4 opacity-50"></div>

          <p className="text-lg md:text-2xl text-gray-600 font-medium">
            因为创作的价值从来不在于创作的形式，
            <br className="md:hidden" />
            而是
            <span className="font-black text-indigo-700 text-xl md:text-3xl mx-2 underline decoration-indigo-300 underline-offset-4 decoration-4">
              创作的意图
            </span>
            。
          </p>
        </div>
      </motion.div>

    </motion.div>
  );
};

export default AigcEditingSlide;