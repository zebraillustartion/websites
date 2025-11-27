import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize, Minimize } from 'lucide-react';

interface SlideControlsProps {
  current: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
}

const SlideControls: React.FC<SlideControlsProps> = ({ current, total, onNext, onPrev }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex items-center gap-4">
      {/* Fullscreen Toggle */}
      <button
        onClick={toggleFullscreen}
        className="p-3 rounded-full bg-white/30 backdrop-blur-sm border border-white/20 text-gray-600 hover:bg-white/50 hover:text-gray-900 transition-all shadow-sm hover:shadow-md active:scale-95 flex items-center justify-center"
        title={isFullscreen ? "退出全屏" : "全屏显示"}
      >
        {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
      </button>

      <div className="text-gray-500 text-sm font-medium tracking-widest backdrop-blur-sm px-3 py-1 rounded-full bg-white/30 border border-white/20 select-none">
        {current + 1} / {total}
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={onPrev}
          disabled={current === 0}
          className="p-3 rounded-full bg-white/40 backdrop-blur-md border border-white/40 text-gray-700 hover:bg-white/60 disabled:opacity-30 transition-all shadow-lg hover:shadow-xl active:scale-95"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={onNext}
          disabled={current === total - 1}
          className="p-3 rounded-full bg-white/40 backdrop-blur-md border border-white/40 text-gray-700 hover:bg-white/60 disabled:opacity-30 transition-all shadow-lg hover:shadow-xl active:scale-95"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default SlideControls;