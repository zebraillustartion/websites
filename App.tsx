
import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import AuroraBackground from './components/AuroraBackground';
import SlideCard from './components/SlideCard';
import SlideControls from './components/SlideControls';
import SuperheroTransformation from './components/SuperheroTransformation';
import FloatingLogosAnimation from './components/FloatingLogosAnimation';
import LlmToolsSlide from './components/LlmToolsSlide';
import AigcToolsSlide from './components/AigcToolsSlide';
import AgentToolsSlide from './components/AgentToolsSlide';
import NewsStreamAnimation from './components/NewsStreamAnimation';
import AiInformationMatrixSlide from './components/AiInformationMatrixSlide';
import NewsResourcesSlide from './components/NewsResourcesSlide';
import PracticalCasesSlide from './components/PracticalCasesSlide';
import InsightResourcesSlide from './components/InsightResourcesSlide';
import ClosingSlide from './components/ClosingSlide';
import { SlideData } from './types';

// Slide Configuration
const slides: SlideData[] = [
  {
    id: '001',
    type: 'cover',
    // Use React Fragment to handle multi-line styling specifically
    title: (
      <>
        <span className="block">成为AI</span>
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-orange-500">
          超级用户
        </span>
      </>
    ),
    subtitle: '如何更好的使用ai',
    customVisual: <SuperheroTransformation />
  },
  
  // --- Section: 去哪用 AI (Where to Use) ---
  {
    id: '029',
    type: 'section',
    title: '去哪用AI？',
    customVisual: <FloatingLogosAnimation />
  },
  {
    id: '031',
    type: 'document',
    title: 'LLM 工具库',
    content: <LlmToolsSlide />
  },
  {
    id: '032',
    type: 'document',
    title: 'AIGC 工具库',
    content: <AigcToolsSlide />
  },
  {
    id: '033',
    type: 'document',
    title: 'Agent 工具库',
    content: <AgentToolsSlide />
  },

  // --- Section: 跟上 AI 节奏 (Keep Up) ---
  {
    id: '034',
    type: 'section',
    title: '跟上AI节奏',
    customVisual: <NewsStreamAnimation />
  },
  {
    id: '035',
    type: 'document',
    title: 'AI信息矩阵',
    content: <AiInformationMatrixSlide />
  },
  {
    id: '036',
    type: 'document',
    title: '新闻信息资源',
    content: <NewsResourcesSlide />
  },
  {
    id: '037',
    type: 'document',
    title: '实操案例资源',
    content: <PracticalCasesSlide />
  },
  {
    id: '038',
    type: 'document',
    title: '洞察展望资源',
    content: <InsightResourcesSlide />
  },

  // --- Closing ---
  {
    id: '039',
    type: 'document',
    title: '结语',
    content: <ClosingSlide />
  }
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  // Navigation function to jump to a specific slide ID
  const jumpToSlide = useCallback((id: string) => {
    const index = slides.findIndex((s) => s.id === id);
    if (index !== -1) {
      setCurrentIndex(index);
    }
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* 1. Background Layer */}
      <AuroraBackground />

      {/* 2. Content Layer */}
      <div className="relative z-10 w-full h-full">
        <AnimatePresence mode='wait'>
          <SlideCard 
            key={currentIndex} 
            slide={slides[currentIndex]} 
            onJump={jumpToSlide}
          />
        </AnimatePresence>
      </div>

      {/* 3. Controls Layer */}
      <SlideControls 
        current={currentIndex} 
        total={slides.length} 
        onNext={nextSlide} 
        onPrev={prevSlide}
      />
    </div>
  );
}
