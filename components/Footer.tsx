
import React from 'react';
import { Droplet } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-honey-dark py-20 text-white">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center mb-8">
          <div className="bg-honey-gold p-3 rounded-full">
            <Droplet className="w-10 h-10 text-honey-dark" />
          </div>
        </div>
        <h2 className="font-serif text-3xl mb-4 text-honey-gold">梨來 Pear-Lai</h2>
        <p className="text-honey-cream/50 uppercase tracking-[0.4em] text-xs mb-12">Pure Manuka Honey · New Zealand Essence</p>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-16 text-sm font-light text-honey-cream/70">
          <a href="#" className="hover:text-honey-gold transition">關於我們</a>
          <a href="#" className="hover:text-honey-gold transition">購物說明</a>
          <a href="#" className="hover:text-honey-gold transition">科學報告</a>
          <a href="#" className="hover:text-honey-gold transition">批發合作</a>
          <a href="#" className="hover:text-honey-gold transition">隱私政策</a>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-white/30 text-xs">
          <p>© {new Date().getFullYear()} 梨來 Pear-Lai. 承載大地的恩賜，分享修復的喜悅.</p>
          <div className="mt-4 md:mt-0 flex gap-6">
            <p className="hover:text-white cursor-pointer transition">Instagram</p>
            <p className="hover:text-white cursor-pointer transition">Facebook</p>
            <p className="hover:text-white cursor-pointer transition">LINE Official</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
