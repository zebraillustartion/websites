import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Rocket } from 'lucide-react';

// Custom 4-point star SVG for a modern "AI/Tech" look
const SparkleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </svg>
);

const SuperheroTransformation: React.FC = () => {
  const [isSuper, setIsSuper] = useState(false);

  return (
    <div 
      className="relative w-full h-60 md:h-96 flex items-center justify-center cursor-pointer group"
      onClick={() => setIsSuper(true)}
    >
      {/* Tooltip hint - Positioned slightly higher on mobile to avoid cut off */}
      {!isSuper && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-2 md:bottom-10 text-gray-400 text-xs md:text-sm font-medium tracking-widest uppercase"
        >
          点击激活 / Click to Activate
        </motion.div>
      )}

      {/* 1. Normal State: Gray User */}
      <motion.div
        className="absolute"
        animate={isSuper ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="p-6 md:p-8 rounded-full bg-gray-200/50 border-2 border-gray-300 shadow-inner backdrop-blur-sm group-hover:scale-105 transition-transform duration-300">
           <User className="w-16 h-16 md:w-20 md:h-20 text-gray-500" />
        </div>
      </motion.div>

      {/* 2. Super State: Rocket */}
      <motion.div
        className="absolute flex items-center justify-center"
        initial={{ scale: 0, opacity: 0, y: 50 }}
        animate={isSuper ? { scale: 1, opacity: 1, y: -20 } : { scale: 0, opacity: 0, y: 50 }}
        transition={{ 
          type: "spring", 
          stiffness: 120, 
          damping: 12,
          delay: 0.2 
        }}
      >
        {/* Glowing Aura */}
        <motion.div 
          className="absolute -inset-16 md:-inset-20 bg-gradient-to-tr from-blue-400 via-purple-400 to-orange-400 rounded-full blur-2xl md:blur-3xl opacity-40"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.7, 0.4],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        
        {/* Icon Container */}
        <div className="relative z-10 w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-orange-500 shadow-[0_0_40px_rgba(99,102,241,0.6)] border border-white/30 flex items-center justify-center overflow-hidden">
           {/* Inner shine effect */}
           <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-white/20"></div>
           
           {/* Rocket Icon */}
           <Rocket 
             className="w-16 h-16 md:w-20 md:h-20 text-white drop-shadow-lg relative z-10" 
             style={{ transform: 'rotate(-45deg) translate(2px, -2px)' }} 
           />
        </div>

        {/* Sparkles */}
        {isSuper && (
          <div className="absolute inset-0 w-full h-full pointer-events-none">
             {[...Array(8)].map((_, i) => {
                 const angle = (i * (360 / 8)) * (Math.PI / 180);
                 const radius = 100 + Math.random() * 30; // Slightly smaller radius for mobile
                 const x = Math.cos(angle) * radius;
                 const y = Math.sin(angle) * radius;
                 const size = Math.random() > 0.5 ? 24 : 14; 
                 
                 return (
                     <motion.div
                        key={i}
                        className="absolute flex items-center justify-center text-yellow-300"
                        style={{ 
                            left: `calc(50% + ${x}px)`, 
                            top: `calc(50% + ${y}px)`,
                        }}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ 
                            scale: [0, 1, 0.5], 
                            opacity: [0, 1, 0],
                            rotate: [0, 45, 0]
                        }}
                        transition={{
                            duration: 2 + Math.random(),
                            repeat: Infinity,
                            delay: Math.random() * 1, 
                            ease: "easeInOut"
                        }}
                     >
                        <SparkleIcon className={`w-${size === 24 ? '6 md:w-8' : '3 md:w-4'} h-${size === 24 ? '6 md:h-8' : '3 md:h-4'} drop-shadow-[0_0_10px_rgba(253,224,71,0.8)]`} />
                     </motion.div>
                 )
             })}
          </div>
        )}

        {/* Speed lines */}
        <motion.div 
           className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex gap-4"
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 0.6 }}
        >
           {[1,2].map(i => (
             <motion.div 
               key={i}
               className="w-1 h-12 md:h-16 bg-gradient-to-t from-transparent to-white/40 rounded-full blur-[0.5px]"
               animate={{ y: [-10, 40], opacity: [1, 0] }}
               transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.3 }}
             />
           ))}
        </motion.div>

      </motion.div>
    </div>
  );
};

export default SuperheroTransformation;