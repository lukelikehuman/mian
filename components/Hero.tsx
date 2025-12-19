
import React from 'react';
import { Droplet, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <header className="relative h-[90vh] md:h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background with subtle animation */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&q=80&w=2560" 
          alt="Honey pouring background" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-honey-dark/20 to-honey-cream"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <div className="flex justify-center mb-6">
          <div className="bg-honey-gold/20 backdrop-blur-sm p-3 rounded-full border border-honey-gold/30">
            <Droplet className="w-8 h-8 text-honey-gold" />
          </div>
        </div>
        
        <p className="text-white/80 tracking-[0.4em] font-light mb-6 uppercase text-sm md:text-base">
          Liquid Gold from New Zealand
        </p>
        
        <h1 className="font-serif text-5xl md:text-8xl text-white mb-8 tracking-tight leading-tight">
          源自森林的液體黃金<br />
          <span className="text-honey-gold">梨來 Pear-Lai</span>
        </h1>
        
        <p className="text-white/95 text-lg md:text-2xl font-light mb-12 max-w-3xl mx-auto leading-relaxed">
          每一滴都蘊含毛利大地的修復能量。<br />
          通過 UMF 權威認證，守護您的每一天健康。
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <button className="bg-honey-gold hover:bg-honey-light text-honey-dark font-bold py-5 px-12 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center gap-2">
            立即探索等級 <ArrowRight className="w-5 h-5" />
          </button>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-medium py-5 px-12 rounded-full transition-all">
            了解科學實證
          </button>
        </div>
      </div>
    </header>
  );
};

export default Hero;
