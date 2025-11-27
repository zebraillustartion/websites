
import React from 'react';
import { motion } from 'framer-motion';
import { Newspaper, Rss, Radio, TrendingUp, Zap, Globe, MessageCircle, Cast } from 'lucide-react';

const newsItems = [
  { icon: Newspaper, text: "AI Daily News", color: "text-blue-600", bg: "bg-blue-100" },
  { icon: TrendingUp, text: "SOTA Model", color: "text-purple-600", bg: "bg-purple-100" },
  { icon: Rss, text: "arXiv Papers", color: "text-red-600", bg: "bg-red-100" },
  { icon: Globe, text: "Industry Shift", color: "text-green-600", bg: "bg-green-100" },
  { icon: Zap, text: "Breaking Change", color: "text-yellow-600", bg: "bg-yellow-100" },
  { icon: MessageCircle, text: "Community Buzz", color: "text-pink-600", bg: "bg-pink-100" },
  { icon: Radio, text: "Live Updates", color: "text-indigo-600", bg: "bg-indigo-100" },
  { icon: Cast, text: "Tech Podcast", color: "text-orange-600", bg: "bg-orange-100" },
];

// Duplicate items to ensure smooth infinite scroll
const marqueeItems = [...newsItems, ...newsItems, ...newsItems];

const NewsStreamAnimation: React.FC = () => {
  return (
    <div className="relative w-full h-[250px] md:h-[350px] flex flex-col items-center justify-center gap-6 overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent pointer-events-none" />

      {/* Row 1: Left Scroll */}
      <div className="w-full relative flex overflow-hidden">
        <motion.div 
           className="flex gap-4 md:gap-6 pl-4"
           animate={{ x: ["0%", "-50%"] }}
           transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
           style={{ width: "fit-content" }}
        >
           {marqueeItems.map((item, i) => (
             <div key={`r1-${i}`} className="flex items-center gap-3 px-5 py-3 md:px-6 md:py-4 bg-white/70 backdrop-blur-md border border-white/60 rounded-2xl shadow-sm whitespace-nowrap min-w-[180px] md:min-w-[220px]">
                <div className={`p-2 rounded-xl ${item.bg} ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <span className="font-bold text-gray-700 text-sm md:text-base">{item.text}</span>
             </div>
           ))}
        </motion.div>
      </div>

      {/* Row 2: Right Scroll */}
      <div className="w-full relative flex overflow-hidden">
        <motion.div 
           className="flex gap-4 md:gap-6 pl-4"
           animate={{ x: ["-50%", "0%"] }}
           transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
           style={{ width: "fit-content" }}
        >
           {marqueeItems.map((item, i) => (
             <div key={`r2-${i}`} className="flex items-center gap-3 px-5 py-3 md:px-6 md:py-4 bg-white/70 backdrop-blur-md border border-white/60 rounded-2xl shadow-sm whitespace-nowrap min-w-[180px] md:min-w-[220px]">
                <div className={`p-2 rounded-xl ${item.bg} ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <span className="font-bold text-gray-700 text-sm md:text-base">{item.text}</span>
             </div>
           ))}
        </motion.div>
      </div>

      {/* Central "LIVE" Badge pulsing */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
         <div className="bg-red-600 text-white px-4 py-1.5 rounded-full text-xs font-bold tracking-widest shadow-lg shadow-red-200 flex items-center gap-2 border-2 border-white">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-200 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            LIVE FEED
         </div>
      </div>

      {/* Fade Edges for smooth entry/exit */}
      <div className="absolute top-0 bottom-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#f0f4f8] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute top-0 bottom-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#f0f4f8] to-transparent z-10 pointer-events-none"></div>

    </div>
  );
};

export default NewsStreamAnimation;
