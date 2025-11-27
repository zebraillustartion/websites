import React from 'react';
import { motion } from 'framer-motion';

const AuroraBackground: React.FC = () => {
  // Colors inspired by the reference: Soft Blue, Peach/Orange, Warm Pink
  // We animate them slowly to create a "living" gradient effect.

  return (
    <div className="fixed inset-0 z-0 w-full h-full overflow-hidden bg-[#eef2ff]">
      {/* Base Gradient Mesh */}
      
      {/* Orb 1: Blue (Top Left) */}
      <motion.div
        className="absolute -top-[10%] -left-[10%] w-[70vw] h-[70vw] rounded-full bg-blue-300/40 blur-[100px]"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Orb 2: Orange/Peach (Center Right) */}
      <motion.div
        className="absolute top-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-orange-300/40 blur-[100px]"
        animate={{
          x: [0, -40, 0],
          y: [0, 60, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Orb 3: Soft Red/Pink (Bottom Left) */}
      <motion.div
        className="absolute -bottom-[10%] left-[10%] w-[60vw] h-[60vw] rounded-full bg-red-200/40 blur-[90px]"
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

       {/* Overlay texture for "grain" feel (Optional, adds tech texture) */}
       <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>
    </div>
  );
};

export default AuroraBackground;