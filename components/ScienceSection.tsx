
import React from 'react';

const ScienceSection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-honey-dark text-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <h2 className="font-serif text-3xl md:text-5xl mb-8 leading-tight">
              不僅是蜂蜜，更是<br />
              <span className="text-honey-gold">大自然的生物活性處方。</span>
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                一般的蜂蜜主要依靠過氧化氫產生抑菌力，但這種成分容易因光照或加熱而分解。
              </p>
              <p>
                紐西蘭麥蘆卡蜂蜜獨有的 <span className="text-white font-bold">MGO (Methylglyoxal)</span> 活性，是一種高度穩定的非過氧化氫活性。即使在高溫或人體體溫下，依然能維持強大的自我保護與修復機制。
              </p>
              <div className="pt-8 grid grid-cols-2 gap-8 border-t border-white/10">
                <div>
                  <div className="text-3xl font-serif text-honey-gold mb-2">UMF™</div>
                  <p className="text-sm">國際公認的品質標章，保證產品的純度與活性。</p>
                </div>
                <div>
                  <div className="text-3xl font-serif text-honey-gold mb-2">NON-GMO</div>
                  <p className="text-sm">非基因改造產品，確保自然純淨不被干預。</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <img 
              src="https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=1200" 
              alt="Honeycomb Detail" 
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-honey-gold text-honey-dark p-8 rounded-xl shadow-xl max-w-xs">
              <p className="font-bold text-xl italic">"Unique Manuka Factor"</p>
              <p className="text-sm mt-2 opacity-80">這是大自然賜予人類最珍貴的修復禮物。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScienceSection;
