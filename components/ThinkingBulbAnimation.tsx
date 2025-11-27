import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Sparkles, Star } from 'lucide-react';

const ThinkingBulbAnimation: React.FC = () => {
  const [isActive, setIsActive] = useState(false);

  // Number of particles for the explosion effect
  const particles = Array.from({ length: 12 });

  return (
    <div 
      className="relative w-full h-[300px] md:h-[400px] flex flex-col items-center justify-center cursor-pointer select-none"
      onClick={() => setIsActive(!isActive)}
    >
      {/* Central Robot Container */}
      <div className="relative z-10 group">
        
        {/* 1. Glow Effect (Background) - Active State */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1.2 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute inset-0 bg-blue-500/30 blur-[60px] rounded-full z-0 pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* 2. Expanding Rings (Radar/Pulse Effect) - Active State */}
        <AnimatePresence>
            {isActive && (
                <>
                    {[0, 1, 2].map((i) => (
                        <motion.div 
                            key={i}
                            className="absolute inset-0 rounded-full border border-blue-400/30 z-0 pointer-events-none"
                            initial={{ scale: 1, opacity: 0.8 }}
                            animate={{ scale: 2 + i * 0.5, opacity: 0 }}
                            transition={{ 
                                duration: 2, 
                                repeat: Infinity, 
                                delay: i * 0.4,
                                ease: "easeOut" 
                            }}
                        />
                    ))}
                </>
            )}
        </AnimatePresence>

        {/* 3. The Robot Icon Circle */}
        <motion.div
          className={`relative z-20 p-8 md:p-10 rounded-full border-4 transition-all duration-500 flex items-center justify-center shadow-xl ${
            isActive 
              ? 'bg-gradient-to-br from-indigo-600 to-purple-600 border-blue-300 shadow-blue-500/50' 
              : 'bg-gray-100 border-gray-200 shadow-sm hover:shadow-md hover:scale-105'
          }`}
          whileTap={{ scale: 0.95 }}
        >
           <Bot 
             size={80} 
             strokeWidth={1.5}
             className={`transition-colors duration-500 w-16 h-16 md:w-24 md:h-24 ${isActive ? 'text-white' : 'text-gray-400'}`} 
           />
        </motion.div>

        {/* 4. Particle Explosion (Stars/Sparkles) - Active State */}
        <AnimatePresence>
          {isActive && (
            <div className="absolute inset-0 pointer-events-none z-30">
               {particles.map((_, i) => {
                 const angle = (i / particles.length) * 360;
                 // Randomize distance for more natural look
                 const radius = 120 + Math.random() * 60; 
                 
                 // Calculate target X/Y based on angle
                 const targetX = Math.cos(angle * Math.PI / 180) * radius;
                 const targetY = Math.sin(angle * Math.PI / 180) * radius;
                 
                 return (
                   <motion.div
                     key={i}
                     className="absolute top-1/2 left-1/2 w-0 h-0 flex items-center justify-center"
                     initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                     animate={{ 
                       x: targetX, 
                       y: targetY,
                       scale: [0, 1.2, 0],
                       opacity: [0, 1, 0],
                       rotate: Math.random() * 360
                     }}
                     transition={{
                       duration: 1.5 + Math.random(), // Random duration
                       ease: "easeOut",
                       repeat: Infinity,
                       repeatDelay: Math.random() * 0.5
                     }}
                   >
                      {i % 2 === 0 ? (
                        <Sparkles className="text-yellow-300 w-5 h-5 md:w-8 md:h-8 drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]" />
                      ) : (
                        <Star className="text-blue-300 w-4 h-4 md:w-6 md:h-6 drop-shadow-[0_0_8px_rgba(147,197,253,0.8)]" fill="currentColor" />
                      )}
                   </motion.div>
                 );
               })}
            </div>
          )}
        </AnimatePresence>

      </div>

      {/* Hint Text */}
      <motion.div 
        className="mt-12 text-sm md:text-base font-bold tracking-widest uppercase"
        animate={{ 
            opacity: isActive ? 0.8 : 1,
            color: isActive ? '#4f46e5' : '#9ca3af' 
        }}
      >
        {isActive ? "AI 已激活 / AI Activated" : "点击激活 / Click to Activate"}
      </motion.div>

    </div>
  );
};

export default ThinkingBulbAnimation;