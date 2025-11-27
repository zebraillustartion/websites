import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Box, FileStack, CheckSquare } from 'lucide-react';

const RobotBoxAnimation: React.FC = () => {
  return (
    <div className="relative w-full h-[200px] md:h-[300px] flex items-end justify-center overflow-visible px-4">
      
      {/* Floor/Track Line */}
      <div className="absolute bottom-4 left-[10%] right-[10%] h-1 bg-gradient-to-r from-gray-200 via-blue-100 to-gray-200 rounded-full" />

      {/* Left Pile: Input Data */}
      <div className="absolute bottom-6 left-[10%] md:left-[15%] flex flex-col items-center">
        <motion.div 
           animate={{ scale: [1, 1.05, 1] }} 
           transition={{ duration: 2, repeat: Infinity }}
           className="relative z-10"
        >
          <FileStack size={48} className="text-gray-400" strokeWidth={1.5} />
        </motion.div>
        <div className="absolute -bottom-1 w-12 h-2 bg-black/10 blur-sm rounded-full" />
        <span className="mt-2 text-xs md:text-sm font-bold text-gray-400 uppercase tracking-wider">Input</span>
      </div>

      {/* Right Pile: Output Results */}
      <div className="absolute bottom-6 right-[10%] md:right-[15%] flex flex-col items-center">
        <div className="relative z-10">
          <CheckSquare size={48} className="text-emerald-500" strokeWidth={1.5} />
          {/* Animated particles appearing when box drops */}
          <motion.div 
             className="absolute -top-4 -right-4"
             animate={{ opacity: [0, 1, 0], y: [0, -10, -5] }}
             transition={{ duration: 4, repeat: Infinity, delay: 1.8, times: [0, 0.1, 1] }}
          >
             <div className="w-2 h-2 bg-emerald-400 rounded-full" />
          </motion.div>
        </div>
        <div className="absolute -bottom-1 w-12 h-2 bg-black/10 blur-sm rounded-full" />
        <span className="mt-2 text-xs md:text-sm font-bold text-emerald-600 uppercase tracking-wider">Output</span>
      </div>

      {/* The Robot Worker */}
      <motion.div
        className="absolute bottom-6 z-20"
        initial={{ left: "20%" }}
        animate={{ 
          left: ["20%", "75%", "75%", "20%", "20%"], // Move R -> Wait -> Move L -> Wait
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          times: [0, 0.45, 0.55, 0.95, 1]
        }}
      >
        <motion.div
           animate={{ 
             scaleX: [1, 1, -1, -1, 1], // Face Right -> Flip to Left -> Face Right
           }}
           transition={{
             duration: 4,
             repeat: Infinity,
             times: [0, 0.45, 0.55, 0.95, 1]
           }}
           className="relative flex flex-col items-center"
        >
          {/* The Box being carried */}
          <motion.div
            className="absolute -right-6 top-4 z-30"
            animate={{ 
              opacity: [1, 1, 0, 0, 1], // Visible going Right, Hidden going Left
              scale: [1, 1, 0.5, 0.5, 1]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              times: [0, 0.4, 0.45, 0.95, 1]
            }}
          >
            <div className="bg-orange-100 border border-orange-300 p-1.5 rounded-lg shadow-sm">
               <Box size={24} className="text-orange-500" strokeWidth={2} />
            </div>
          </motion.div>

          {/* Robot Icon */}
          <Bot size={80} className="text-indigo-600 drop-shadow-lg" strokeWidth={1.5} />
          
          {/* Robot Shadow */}
          <div className="absolute -bottom-2 w-16 h-3 bg-black/20 blur-md rounded-full" />
        </motion.div>
      </motion.div>

    </div>
  );
};

export default RobotBoxAnimation;