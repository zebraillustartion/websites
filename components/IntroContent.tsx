import React from 'react';
import { motion } from 'framer-motion';

const pVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const IntroContent: React.FC = () => {
  return (
    <div className="space-y-6 md:space-y-12 text-left">
      {/* Mobile: text-base/lg. Desktop: text-3xl/4xl */}
      <motion.p variants={pVariants} className="text-lg md:text-3xl lg:text-4xl leading-relaxed font-light text-gray-700">
        AI技术这几年飞速发展，2025年“AI”已经不是技术人员的小众狂欢，正在成为
        <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 px-1">
          每个人手里的“标配”工具
        </span>。
      </motion.p>

      <motion.p variants={pVariants} className="text-base md:text-2xl lg:text-3xl leading-relaxed text-gray-600">
        媒体预测
        <span className="font-bold text-blue-600 mx-1">2026年</span>
        将是
        <span className="font-black text-purple-600 mx-1">‘AI应用爆发年’</span>
        但我们不必等到那时。
      </motion.p>

      <motion.div variants={pVariants} className="p-4 md:p-6 bg-white/30 rounded-2xl border border-white/40">
        <p className="text-base md:text-xl lg:text-2xl text-gray-600 leading-relaxed">
          在今年我和AI组的小伙伴也一直尝试探索AI和我们工作融合到的方式，现在我们有部分项目高度依赖AI技术。
          <br className="hidden md:block"/>
          <span className="font-medium text-indigo-600/90 mt-2 inline-block">
            这个比例在未来可能会更高。
          </span>
        </p>
      </motion.div>

      <motion.p variants={pVariants} className="text-base md:text-2xl lg:text-3xl leading-relaxed text-gray-600">
        为了让大家也能更好地使用AI，自主地找到合适的AI，帮助我们工作的各方面。我把我们关于在今年使用AI的
        <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500 mx-1 underline decoration-orange-200 underline-offset-4">
          通用经验
        </span>
        分享给大家，希望更多伙伴开始自主对AI进行探索，找到更多能帮助到我们工作的方式。
      </motion.p>
    </div>
  );
};

export default IntroContent;