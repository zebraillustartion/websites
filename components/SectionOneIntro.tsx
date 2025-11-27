import React from 'react';
import { motion, Variants } from 'framer-motion';
import { MessageSquare, Image as ImageIcon, Code, Music } from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 50 }
  }
};

const features = [
  { Icon: MessageSquare, label: "与我们对话", color: "text-blue-500", bg: "bg-blue-50" },
  { Icon: ImageIcon, label: "生成图像", color: "text-purple-500", bg: "bg-purple-50" },
  { Icon: Code, label: "辅助编程", color: "text-green-500", bg: "bg-green-50" },
  { Icon: Music, label: "创作音乐", color: "text-pink-500", bg: "bg-pink-50" },
];

const SectionOneIntro: React.FC = () => {
  return (
    <motion.div 
      className="w-full flex flex-col gap-6 md:gap-12 text-center px-2 md:px-0"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Part 1: Definition */}
      <motion.div variants={itemVariants}>
        <p className="text-lg md:text-3xl lg:text-4xl text-gray-700 font-light leading-relaxed">
          当我们谈论AI时，通常指的是
          <br className="md:hidden" />
          <span className="inline-block mx-2 font-black text-2xl md:text-4xl lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 transform scale-110">
            【生成式AI】
          </span>
        </p>
      </motion.div>

      {/* Part 2: Feature Grid */}
      <motion.div variants={itemVariants} className="w-full">
        <p className="text-base md:text-xl text-gray-500 mb-4 md:mb-8">它已经能胜任许多任务</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5, scale: 1.02 }}
              className="flex flex-col items-center justify-center p-4 md:p-6 bg-white/40 backdrop-blur-sm border border-white/50 rounded-2xl shadow-sm hover:shadow-md transition-all"
            >
              <div className={`p-3 md:p-4 rounded-full ${feature.bg} mb-3 md:mb-4`}>
                <feature.Icon className={`w-6 h-6 md:w-8 md:h-8 ${feature.color}`} />
              </div>
              <span className="text-sm md:text-lg font-medium text-gray-700">{feature.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Part 3: Powerful */}
      <motion.div variants={itemVariants} className="py-2 md:py-4">
        <p className="text-lg md:text-3xl text-gray-600 leading-relaxed">
          虽然它每一项都还不完美，但已经
          <motion.span 
            className="inline-block mx-1 md:mx-2 font-black text-2xl md:text-4xl text-blue-600"
            animate={{ 
              scale: [1, 1.1, 1],
              textShadow: [
                "0 0 0px rgba(37,99,235,0)",
                "0 0 20px rgba(37,99,235,0.5)",
                "0 0 0px rgba(37,99,235,0)"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            足够强大
          </motion.span>
        </p>
      </motion.div>

      {/* Part 4: The Question & Shift */}
      <motion.div variants={itemVariants} className="bg-white/30 border border-white/50 rounded-3xl p-6 md:p-10 shadow-lg">
        <p className="text-base md:text-2xl text-gray-600 mb-4 md:mb-6">
          那么，当这位<span className="italic text-gray-800">‘全能却又笨拙’</span>的新同事加入团队，<br className="md:hidden"/>我们该如何与它相处？
        </p>
        <div className="h-px w-20 bg-gray-300 mx-auto my-4 md:my-6"></div>
        <p className="text-lg md:text-3xl font-bold text-gray-800">
          答案在于一次关键的
          <span className="relative inline-block mx-2 text-orange-600 z-10">
            思维转变
            <motion.span 
              className="absolute bottom-1 left-0 w-full h-2 md:h-3 bg-orange-200/80 -z-10 rounded-sm"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ delay: 1, duration: 0.8 }}
            />
          </span>
        </p>
      </motion.div>

    </motion.div>
  );
};

export default SectionOneIntro;