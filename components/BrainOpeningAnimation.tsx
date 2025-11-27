import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Lightbulb, Sparkles, Zap, Star } from 'lucide-react';

const BrainOpeningAnimation: React.FC = () => {
  // Generate particles for the explosion effect
  const particles = Array.from({ length: 15 });

  return (
    // Responsive height: 200px (mobile) to 400px (desktop)
    <div className="relative w-full h-[200px] md:h-[400px] flex items-end justify-center overflow-visible">
      
      {/* Central Brain Container */}
      <motion.div
        className="relative z-10 origin-bottom"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "backOut" }}
      >
        {/* Brain Icon - Responsive size */}
        <div className="relative text-indigo-600 p-2 md:p-4">
          <Brain className="w-20 h-20 md:w-32 md:h-32 lg:w-[140px] lg:h-[140px]" strokeWidth={1.2} />
          
          {/* Inner pulsing glow */}
          <motion.div 
            className="absolute inset-0 bg-indigo-400/30 rounded-full blur-2xl"
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </div>
      </motion.div>

      {/* Exploding Ideas (Particles) */}
      <div className="absolute bottom-[80px] md:bottom-[120px] left-1/2 w-0 h-0">
        {particles.map((_, i) => {
          // Randomize trajectory
          // Mobile: Tighter spread (120px width), Shorter height (120px height)
          // Desktop: Wide spread (500px width), Tall height (300px height)
          // We use responsive CSS variables or simple window check logic logic is hard in pure CSS render,
          // so we'll use conservative values that scale via % or use viewport units if possible, 
          // but here we'll just use smaller random multipliers.
          
          // Using a simple heuristic: we render them, but CSS will handle layout. 
          // Note: In a real app, we might use `useWindowSize` hook. 
          // Here we simply reduce the base multiplier to be safe for mobile, and trust the motion `x/y`
          
          const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
          const spreadX = isMobile ? 150 : 500;
          const spreadY = isMobile ? 150 : 350;

          const randomX = (Math.random() - 0.5) * spreadX;
          const randomY = -50 - Math.random() * spreadY; // Start slightly up (-50)
            
          const randomDelay = Math.random() * 3;
          const Icon = [Lightbulb, Sparkles, Zap, Star][i % 4];
          const color = [
            'text-yellow-400', 
            'text-purple-400', 
            'text-blue-400', 
            'text-pink-400'
          ][i % 4];

          return (
            <motion.div
              key={i}
              className={`absolute ${color}`}
              initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              animate={{
                x: randomX,
                y: randomY,
                scale: [0, 1.2, 0.5], // Grow then shrink
                opacity: [0, 1, 0],    // Fade in then out
                rotate: Math.random() * 360
              }}
              transition={{
                duration: 2.5 + Math.random() * 1.5,
                repeat: Infinity,
                delay: randomDelay,
                ease: "easeOut"
              }}
            >
              <Icon size={isMobile ? 16 : 24 + Math.random() * 10} fill="currentColor" fillOpacity={0.2} />
            </motion.div>
          );
        })}
      </div>

      {/* Connecting Lines (Synapses look) */}
      <svg className="absolute bottom-[90px] md:bottom-[130px] left-1/2 -translate-x-1/2 w-[280px] md:w-[400px] h-[150px] md:h-[300px] pointer-events-none opacity-30 overflow-visible">
        <defs>
          <linearGradient id="grad1" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" style={{ stopColor: '#4f46e5', stopOpacity: 0 }} />
            <stop offset="100%" style={{ stopColor: '#a855f7', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        {[...Array(5)].map((_, i) => (
          <motion.path
            key={i}
            // Slightly tighter paths
            d={`M${140 + (i*0)},${200} Q${70 + i * 35},100 ${20 + i * 50},0`}
            stroke="url(#grad1)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1], opacity: [0, 1, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut"
            }}
          />
        ))}
      </svg>

    </div>
  );
};

export default BrainOpeningAnimation;