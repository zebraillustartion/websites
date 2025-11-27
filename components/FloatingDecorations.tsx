import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Brain, Sparkles, Zap } from 'lucide-react';

const icons = [
  { 
    id: 'top-left',
    Icon: Bot, 
    color: 'text-blue-500', 
    positionClass: 'top-[5vh] left-[5vw]',
    delay: 0 
  },
  { 
    id: 'top-right',
    Icon: Brain, 
    color: 'text-purple-500', 
    positionClass: 'top-[5vh] right-[5vw]', 
    delay: 0.5 
  },
  { 
    id: 'bottom-right',
    Icon: Sparkles, 
    color: 'text-pink-500', 
    positionClass: 'bottom-[5vh] right-[5vw]', 
    delay: 1 
  },
  { 
    id: 'bottom-left',
    Icon: Zap, 
    color: 'text-yellow-500', 
    positionClass: 'bottom-[5vh] left-[5vw]', 
    delay: 1.5 
  },
];

const FloatingDecorations: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {icons.map((item) => (
        <motion.div
          key={item.id}
          className={`absolute ${item.positionClass} ${item.color} pointer-events-auto cursor-pointer z-50`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            y: [0, -10, 0] 
          }}
          transition={{
            opacity: { duration: 0.8, delay: item.delay },
            scale: { type: "spring", stiffness: 50, delay: item.delay },
            y: { 
              duration: 4 + Math.random(), 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: item.delay 
            }
          }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
        >
          <div className="p-4 md:p-6 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/60 hover:border-blue-300 transition-colors duration-300">
             <item.Icon size={32} strokeWidth={2} className="opacity-90 w-8 h-8 md:w-12 md:h-12" />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingDecorations;