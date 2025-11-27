
import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, Zap, Image, Code, Star, Search, Palette, Cpu } from 'lucide-react';

const tools = [
  {
    name: "ChatGPT",
    icon: Bot,
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-600",
    shadow: "shadow-emerald-100",
    x: -140, 
    y: -100, 
    rotate: -6,
    delay: 0
  },
  {
    name: "Gemini",
    icon: Sparkles,
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-600",
    shadow: "shadow-blue-100",
    x: 140, 
    y: -80, 
    rotate: 6,
    delay: 1.5
  },
  {
    name: "Claude",
    icon: Zap,
    bg: "bg-orange-50",
    border: "border-orange-200",
    text: "text-orange-600",
    shadow: "shadow-orange-100",
    x: -130, 
    y: 80, 
    rotate: 3,
    delay: 0.8
  },
  {
    name: "Midjourney",
    icon: Image,
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    text: "text-indigo-600",
    shadow: "shadow-indigo-100",
    x: 130, 
    y: 100, 
    rotate: -3,
    delay: 2.2
  },
  {
    name: "Copilot",
    icon: Code,
    bg: "bg-gray-50",
    border: "border-gray-200",
    text: "text-gray-700",
    shadow: "shadow-gray-200",
    x: 0,
    y: 120, // Moved down
    rotate: 0,
    delay: 1.2,
    scale: 1.1,
    zIndex: 10
  },
  // --- New Tools ---
  {
    name: "Perplexity",
    icon: Search,
    bg: "bg-teal-50",
    border: "border-teal-200",
    text: "text-teal-600",
    shadow: "shadow-teal-100",
    x: 0,
    y: -140, // Top center
    rotate: -2,
    delay: 2.5
  },
  {
    name: "Stable Diff.",
    icon: Palette,
    bg: "bg-purple-50",
    border: "border-purple-200",
    text: "text-purple-600",
    shadow: "shadow-purple-100",
    x: -170,
    y: 0, // Left
    rotate: 4,
    delay: 1.8
  },
  {
    name: "Grok",
    icon: Cpu,
    bg: "bg-gray-100",
    border: "border-gray-300",
    text: "text-gray-800",
    shadow: "shadow-gray-200",
    x: 170,
    y: 10, // Right
    rotate: -4,
    delay: 3.0
  }
];

const FloatingLogosAnimation: React.FC = () => {
  // Generate particles for sparkle effect
  const particles = Array.from({ length: 25 }).map((_, i) => ({
    x: (Math.random() - 0.5) * 700,
    y: (Math.random() - 0.5) * 500,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 2,
    scale: 0.4 + Math.random() * 0.6
  }));

  return (
    <div className="relative w-full h-[400px] flex items-center justify-center overflow-visible">
      
      {/* 1. Central Glow Aura */}
      <motion.div 
         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[650px] md:h-[650px] bg-gradient-to-r from-blue-100/30 via-purple-100/30 to-pink-100/30 blur-[90px] rounded-full pointer-events-none"
         animate={{ 
           scale: [1, 1.15, 1], 
           opacity: [0.5, 0.7, 0.5],
         }}
         transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* 2. Sparkles/Stars Effect */}
      {particles.map((p, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute top-1/2 left-1/2 text-yellow-400 pointer-events-none"
          initial={{ x: p.x, y: p.y, opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 1, 0], 
            scale: [0, p.scale, 0],
            rotate: [0, 180]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut"
          }}
        >
           {i % 3 === 0 ? (
             <Sparkles size={24} className="drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]" />
           ) : (
             <Star size={12} fill="currentColor" className="drop-shadow-[0_0_5px_rgba(250,204,21,0.6)]" />
           )}
        </motion.div>
      ))}

      {/* 3. Floating Tools Logos */}
      {tools.map((tool, idx) => (
        <motion.div
          key={idx}
          className={`absolute flex items-center gap-3 px-4 py-3 md:px-5 md:py-3 rounded-2xl border ${tool.bg} ${tool.border} shadow-lg ${tool.shadow} cursor-default backdrop-blur-sm bg-white/70`}
          style={{ 
            left: "50%", 
            top: "50%",
            zIndex: tool.zIndex || 1
          }}
          initial={{ x: 0, y: 0, scale: 0, opacity: 0 }} // Start from center
          animate={{ 
            x: tool.x, // Move to designated grid position
            y: [tool.y - 10, tool.y + 10, tool.y - 10], // Float
            scale: tool.scale || 1,
            opacity: 1,
            rotate: [tool.rotate - 3, tool.rotate + 3, tool.rotate - 3]
          }}
          transition={{
            x: { type: "spring", stiffness: 40, damping: 12, delay: idx * 0.1 },
            y: { duration: 4 + Math.random(), repeat: Infinity, ease: "easeInOut", delay: tool.delay },
            rotate: { duration: 5 + Math.random(), repeat: Infinity, ease: "easeInOut", delay: tool.delay },
            opacity: { duration: 0.6, delay: idx * 0.1 },
            scale: { type: "spring", stiffness: 60, delay: idx * 0.1 }
          }}
          whileHover={{ scale: (tool.scale || 1) * 1.15, zIndex: 50 }}
        >
          <div className={`p-1.5 md:p-2 rounded-xl bg-white ${tool.text}`}>
             <tool.icon size={20} className="md:w-6 md:h-6" />
          </div>
          <span className={`font-bold text-sm md:text-lg ${tool.text}`}>{tool.name}</span>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingLogosAnimation;
