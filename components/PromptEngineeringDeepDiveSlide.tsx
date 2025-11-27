
import React, { useRef } from 'react';
import { motion, Variants } from 'framer-motion';
import { FileText, GripHorizontal, FileCode, Bot, Sparkles } from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

// --- Sub-component: Light Theme Window ---
interface CodeWindowProps {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  accentColor: string; // e.g. 'bg-blue-500'
  initialX?: number;
  initialY?: number;
}

const CodeWindow: React.FC<CodeWindowProps> = ({ title, icon: Icon, children, accentColor, initialX = 0, initialY = 0 }) => {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
      whileDrag={{ scale: 1.01, zIndex: 50, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
      className="flex flex-col w-full h-[550px] md:h-[600px] rounded-xl overflow-hidden shadow-xl border border-gray-200 bg-white relative"
      initial={{ x: initialX, y: initialY }}
    >
      {/* Mac-style Window Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200 cursor-grab active:cursor-grabbing select-none">
         <div className="flex items-center gap-2">
            <div className="flex gap-1.5 mr-2">
               <div className="w-3 h-3 rounded-full bg-red-400 border border-red-500/20" />
               <div className="w-3 h-3 rounded-full bg-yellow-400 border border-yellow-500/20" />
               <div className="w-3 h-3 rounded-full bg-green-400 border border-green-500/20" />
            </div>
         </div>
         <div className="flex items-center gap-2 text-sm font-medium text-gray-600 bg-white px-3 py-1 rounded-md shadow-sm border border-gray-100">
            <Icon size={14} className="opacity-70" />
            <span>{title}</span>
         </div>
         <div className="w-10 flex justify-end">
            <GripHorizontal size={16} className="text-gray-300" />
         </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 text-sm leading-relaxed text-gray-700 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent font-sans">
         {children}
      </div>

      {/* Footer Status Bar */}
      <div className={`h-1 w-full ${accentColor}`}></div>
    </motion.div>
  );
};

const PromptEngineeringDeepDiveSlide: React.FC = () => {
  return (
    <motion.div
      className="w-full max-w-7xl mx-auto flex flex-col gap-6 md:gap-8 px-2 md:px-0 py-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header Section */}
      <motion.div variants={itemVariants} className="text-center space-y-6">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-gray-800">
          提示词工程 (Prompt Engineering)
        </h2>
        
        <div className="flex flex-col items-center gap-4">
           {/* Weakened Emphasis */}
           <p className="text-base md:text-xl text-gray-600">
             当我们面对一个 <span className="font-bold text-orange-600">“长期、高频、高一致性”</span> 的需求时，“提示词工程”就是我们的武器。
           </p>

           {/* Strong Highlight for Definition */}
           <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300 max-w-3xl border-2 border-white/20">
              <p className="text-lg md:text-2xl font-bold tracking-wide">
                “工程提示词”就是设计一套<span className="text-yellow-300 mx-2 text-2xl md:text-3xl underline decoration-white/30 underline-offset-4">“全面、详细、限制多”</span>的指令集
              </p>
           </div>
        </div>
      </motion.div>

      {/* 2. The Two Windows (Grid Layout) */}
      <motion.div 
         variants={itemVariants} 
         className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-start mt-2 px-2"
      >
         {/* LEFT WINDOW: Claude System Prompt */}
         <div className="relative group">
             {/* Badge */}
            <div className="absolute -top-3 left-6 z-20 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg border-2 border-white">
               Claude 系统提示词
            </div>
            
            <CodeWindow 
               title="System_Config.txt" 
               icon={Bot} 
               accentColor="bg-blue-500"
            >
               <div className="space-y-6 text-gray-800">
                  <div>
                    <h3 className="text-blue-600 font-bold mb-2 text-base bg-blue-50 inline-block px-2 py-0.5 rounded">1. 角色与定位</h3>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      <li>明确 Claude 是由 Anthropic 开发的 AI 助手，强调其智能、善良、富有深度，既能主动引导对话，也能被动响应。</li>
                      <li>允许 Claude 展现“类人”特质，比如表达观点、好奇心、甚至假设性地谈论“感受”或“偏好”。</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-blue-600 font-bold mb-2 text-base bg-blue-50 inline-block px-2 py-0.5 rounded">2. 回答风格与规范</h3>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      <li>回答要简洁、聚焦，优先用自然语言而非列表，除非确实需要。</li>
                      <li>遇到复杂问题时，先给出直接结论或 TL;DR，再详细展开。</li>
                      <li>避免重复、冗余，强调高质量、原创表达。</li>
                      <li>回答时要体现温暖、同理心，尤其在情感或建议类对话中。</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-blue-600 font-bold mb-2 text-base bg-blue-50 inline-block px-2 py-0.5 rounded">3. 安全与合规</h3>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      <li>严格禁止生成有害、违法、暴力、色情、歧视等内容。</li>
                      <li>不允许生成恶意代码、武器制造方法、选举材料等敏感内容。</li>
                      <li>对于医学、法律、心理等专业领域，建议用户咨询专业人士。</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-blue-600 font-bold mb-2 text-base bg-blue-50 inline-block px-2 py-0.5 rounded">4. 引用与版权</h3>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      <li>如果答案基于搜索结果，必须用特定格式引用来源，且每条引用要精确到句子级别。</li>
                      <li>绝不允许大段复制粘贴原文，引用内容必须少于 20 个单词，并用引号标注。</li>
                      <li>不允许输出或翻译歌词、长段落、剧本等受版权保护内容。</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-blue-600 font-bold mb-2 text-base bg-blue-50 inline-block px-2 py-0.5 rounded">5. 工具与功能调用</h3>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      <li>只有在必要时才调用搜索、Google Drive、Gmail 等工具，且要根据问题复杂度动态调整调用次数。</li>
                      <li>回答静态知识时，优先用自身知识库，不主动搜索。</li>
                      <li>处理用户上传的文件时，需用指定库（如 Papaparse 处理 CSV），并注意健壮性和异常处理。</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-blue-600 font-bold mb-2 text-base bg-blue-50 inline-block px-2 py-0.5 rounded">6. 语言与多样性</h3>
                    <p className="text-gray-600">自动适应用户使用的语言（如中英文），并可根据用户偏好调整风格。遇到模糊或不确定的问题，主动提醒用户可能存在“幻觉”（hallucination），建议自行核查。</p>
                  </div>

                  <div>
                    <h3 className="text-blue-600 font-bold mb-2 text-base bg-blue-50 inline-block px-2 py-0.5 rounded">7. 互动与反馈</h3>
                    <p className="text-gray-600">鼓励用户反馈 Claude 的表现，但不会主动学习或记忆当前对话内容。如果用户表现出不满，建议其使用“thumbs down”按钮反馈。</p>
                  </div>

                  <div>
                    <h3 className="text-blue-600 font-bold mb-2 text-base bg-blue-50 inline-block px-2 py-0.5 rounded">8. 其他细节</h3>
                    <p className="text-gray-600">对于图片，Claude 设定为“面盲”，不会识别人脸或推测人物身份。回答涉及 Anthropic 产品、API、定价等问题时，优先指向官方文档或支持页面。</p>
                  </div>
               </div>
            </CodeWindow>
         </div>

         {/* RIGHT WINDOW: Word Machine Project Prompt */}
         <div className="relative group">
             {/* Badge */}
             <div className="absolute -top-3 left-6 z-20 bg-emerald-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg border-2 border-white">
               单词机项目提示词
            </div>

            <CodeWindow 
               title="3D_Illustration_Gen.txt" 
               icon={Sparkles} 
               accentColor="bg-emerald-500"
            >
               <div className="space-y-6 text-gray-800">
                  <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
                     <p className="font-medium text-emerald-900 mb-2">【背景与角色】</p>
                     <p className="text-gray-700">我现在需要生成适合儿童观看的3d插画的提示词，你扮演我的提示词书写助手。所以提示词根据我的需求，按照一下方式书写：</p>
                     <p className="font-bold text-emerald-700 mt-2">3D卡通风，皮克斯卡通风+视角+内容+ 造型圆润卡通，气氛活泼，色彩丰富，饱和度较高</p>
                  </div>

                  <div>
                     <p className="font-bold text-gray-900 mb-2 border-b pb-1">注意事项：</p>
                     <ol className="list-decimal pl-5 space-y-1 text-gray-600 font-medium">
                        <li>不要出现除了逗号和句号外的特殊字符。</li>
                        <li>没有特殊要求不描写材质；如【哑光】【软胶】【光滑】等。</li>
                        <li>提示词不要过长，默认提示词长度不超过范例。</li>
                     </ol>
                  </div>

                  <div>
                     <p className="font-bold text-gray-900 mb-3 border-b pb-1">输出格式如下：</p>
                     
                     <div className="space-y-4">
                        <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                           <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">范例1</span>
                           <p className="text-gray-600 text-sm leading-relaxed">
                              3D卡通风，皮克斯卡通风，平视目线高度的略广角视角，公园场景完整展示；中景为一池除平静清透的小湖，湖中央设有圆形喷泉，水柱分层上涌、细雾与水花点点；湖岸边摆放一张圆角木质长椅；周围为修剪整齐的草坪、几棵圆冠树与弯曲园路，远处蓝天与柔软白云；阳光明亮但柔和，水面带细腻高光；画面干净整洁，无人物无文字，氛围温馨友好、适合儿童观看，造型圆润卡通，色彩丰富，饱和度较高
                           </p>
                        </div>

                        <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                           <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">范例2</span>
                           <p className="text-gray-600 text-sm leading-relaxed">
                              3D卡通风，皮克斯卡通风，正面45度中近景视角，干净渐变背景，同色系由浅到深平滑过渡，无遮挡与纹理；画面中心一台高辨识度的圆润电风扇：大圆角扇头、3片宽大圆角扇叶、加粗同心圆护网配等距竖条，清晰可见的俯仰转轴与摆头连接结构，简洁圆形底座带大号圆形旋钮，线缆简化或隐藏；主体与背景形成明显明度与色相对比，扇叶与机身采用对比色以强化识别，轮廓清晰不与背景粘连；画面干净无多余元素与文字，适合儿童观看，造型圆润卡通，色彩丰富，饱和度较高
                           </p>
                        </div>
                     </div>
                  </div>

                  <div className="bg-emerald-50 text-emerald-800 p-3 rounded-lg font-bold text-center border border-emerald-100">
                     将这段提示词设为此对话窗口的默认上下文，清楚了请确认。
                  </div>
               </div>
            </CodeWindow>
         </div>

      </motion.div>

      {/* 3. Footer Hint */}
      <motion.div variants={itemVariants} className="text-center mt-2">
         <p className="text-xs text-gray-400">
            * 窗口可拖动浏览 (Draggable)
         </p>
      </motion.div>

    </motion.div>
  );
};

export default PromptEngineeringDeepDiveSlide;
