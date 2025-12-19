
import React from 'react';
// Fixed: Changed MessageCircleQuote to MessageCircle as MessageCircleQuote is not exported by lucide-react
import { MessageCircle } from 'lucide-react';

const StickyCTA: React.FC = () => {
  const lineUrl = "https://lin.ee/EwSR70X";

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <a 
        href={lineUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-3 bg-[#06C755] hover:bg-[#05b34c] text-white px-8 py-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 group"
      >
        <MessageCircle className="w-6 h-6 animate-pulse group-hover:animate-none" />
        <div className="flex flex-col items-start leading-none">
          <span className="text-[10px] opacity-80 mb-1">專人線上諮詢</span>
          <span className="font-bold text-lg">立即訂購</span>
        </div>
      </a>
    </div>
  );
};

export default StickyCTA;