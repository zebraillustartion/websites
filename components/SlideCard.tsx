
import React, { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { SlideData } from '../types';
import { ImageOff, Map, Database, ChevronRight } from 'lucide-react';
import FloatingDecorations from './FloatingDecorations';

interface SlideCardProps {
  slide: SlideData;
  onJump?: (id: string) => void;
}

const SlideCard: React.FC<SlideCardProps> = ({ slide, onJump }) => {
  const [imgError, setImgError] = useState(false);

  // Reset error state when slide changes
  React.useEffect(() => {
    setImgError(false);
  }, [slide.image]);

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 12 }
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Decorations - Fixed position relative to screen */}
      {slide.decorations && <FloatingDecorations />}

      {/* Main Content Scrollable Area */}
      <motion.div
        className="w-full h-full overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-gray-300/50 scrollbar-track-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Inner Container: Centers content, provides max-width, ensures padding */}
        <div className="min-h-full w-full max-w-[1440px] mx-auto px-6 py-12 md:px-16 md:py-20 flex flex-col justify-center relative z-10 pb-32">
          
          <motion.div 
            className="w-full"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {slide.type === 'cover' && (
              <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col items-start space-y-6 lg:space-y-8">
                   <motion.div variants={itemVariants}>
                    <span className="px-4 py-1.5 text-sm font-bold tracking-wider text-blue-600 uppercase bg-blue-50/80 rounded-full border border-blue-100">
                      Internal Training
                    </span>
                  </motion.div>
                  
                  <motion.div variants={itemVariants}>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-gray-900 leading-[1.1] tracking-tight">
                      {slide.title}
                    </h1>
                  </motion.div>

                  <motion.p variants={itemVariants} className="text-xl md:text-2xl lg:text-3xl text-gray-600 font-light max-w-2xl">
                    {slide.subtitle}
                  </motion.p>

                  {!slide.customVisual && (
                    <motion.div variants={itemVariants} className="pt-8">
                      <div className="h-1.5 w-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                    </motion.div>
                  )}

                  {/* Navigation Buttons for Cover Slide */}
                  {slide.id === '001' && onJump && (
                    <motion.div variants={itemVariants} className="pt-4 flex flex-wrap gap-4">
                      <button 
                        onClick={() => onJump('029')} // Jump to "去哪用AI"
                        className="group flex items-center gap-3 px-6 py-3 rounded-full bg-white/60 border border-purple-200 shadow-sm hover:shadow-md hover:bg-white transition-all duration-300"
                      >
                        <div className="p-2 bg-purple-100 text-purple-600 rounded-full group-hover:scale-110 transition-transform">
                          <Map size={20} />
                        </div>
                        <span className="text-gray-700 font-bold text-lg group-hover:text-purple-700">去哪用 AI</span>
                        <ChevronRight size={16} className="text-gray-400 group-hover:text-purple-400" />
                      </button>

                      <button 
                        onClick={() => onJump('034')} // Jump to "跟上AI节奏" (Section 5)
                        className="group flex items-center gap-3 px-6 py-3 rounded-full bg-white/60 border border-orange-200 shadow-sm hover:shadow-md hover:bg-white transition-all duration-300"
                      >
                        <div className="p-2 bg-orange-100 text-orange-600 rounded-full group-hover:scale-110 transition-transform">
                          <Database size={20} />
                        </div>
                        <span className="text-gray-700 font-bold text-lg group-hover:text-orange-700">AI 信息库</span>
                        <ChevronRight size={16} className="text-gray-400 group-hover:text-orange-400" />
                      </button>
                    </motion.div>
                  )}
                </div>

                {slide.customVisual && (
                  <motion.div variants={itemVariants} className="w-full flex justify-center lg:justify-end">
                     {slide.customVisual}
                  </motion.div>
                )}
              </div>
            )}

            {slide.type === 'document' && (
              <div className="max-w-5xl mx-auto w-full">
                <div className="flex flex-col items-center mb-8 md:mb-12">
                   {/* Optional small title if needed, or rely on content */}
                </div>
                {slide.content}
              </div>
            )}

            {slide.type === 'section' && (
              <div className="flex flex-col items-center justify-center text-center space-y-12 py-10">
                <motion.h1
                  variants={itemVariants}
                  className="text-5xl md:text-7xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 leading-tight py-4"
                >
                  {slide.title}
                </motion.h1>
                
                {slide.customVisual && (
                  <motion.div variants={itemVariants} className="w-full flex justify-center max-w-4xl mx-auto">
                    {slide.customVisual}
                  </motion.div>
                )}
              </div>
            )}

            {slide.type === 'content' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
                <div className="lg:col-span-5 flex flex-col justify-center space-y-6 lg:border-r lg:border-gray-200/50 lg:pr-12">
                   <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                      {slide.title}
                   </motion.h2>
                   {slide.subtitle && (
                     <motion.p variants={itemVariants} className="text-xl md:text-2xl text-gray-500 font-medium">
                       {slide.subtitle}
                     </motion.p>
                   )}
                </div>
                <div className="lg:col-span-7 flex flex-col justify-center">
                   {slide.bullets && (
                     <ul className="space-y-6 mb-8">
                       {slide.bullets.map((bullet, idx) => (
                         <motion.li key={idx} variants={itemVariants} className="flex items-start gap-6 group">
                           <span className="flex-shrink-0 w-10 h-10 rounded-full bg-white flex items-center justify-center text-blue-600 text-lg font-bold shadow-md border border-blue-100 group-hover:scale-110 transition-transform">
                              {idx + 1}
                           </span>
                           <span className="text-xl md:text-2xl text-gray-700 font-light leading-relaxed pt-1">
                             {bullet}
                           </span>
                         </motion.li>
                       ))}
                     </ul>
                   )}
                   
                   {slide.image && (
                     <motion.div variants={itemVariants}>
                       <div className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white aspect-video bg-gray-100">
                          {!imgError ? (
                            <img 
                              src={slide.image} 
                              alt="Slide visual" 
                              className="w-full h-full object-cover"
                              onError={() => setImgError(true)}
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 bg-gray-50">
                              <ImageOff size={48} className="mb-2 opacity-50" />
                              <span className="text-sm">Image not found</span>
                            </div>
                          )}
                       </div>
                     </motion.div>
                   )}

                   {slide.content && <motion.div variants={itemVariants}>{slide.content}</motion.div>}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default SlideCard;
