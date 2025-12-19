
import React from 'react';
import { Award, Leaf, Microscope } from 'lucide-react';

const QualityTrust: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl mb-4 text-honey-dark">我們對「真誠」的堅持</h2>
          <div className="w-16 h-1 bg-honey-gold mx-auto"></div>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-stretch">
          <div className="flex-1 bg-honey-cream/30 p-10 rounded-2xl border border-honey-gold/10">
            <Award className="w-10 h-10 text-honey-gold mb-6" />
            <h3 className="text-xl font-bold mb-4">無高溫處理</h3>
            <p className="text-gray-500 leading-relaxed">
              我們堅持不經過高溫加熱處理 (Cold Pressed)，完整保留麥蘆卡蜂蜜珍貴的天然酶、維生素與微量元素，這與市售經過精煉的蜂蜜完全不同。
            </p>
          </div>
          <div className="flex-1 bg-honey-cream/30 p-10 rounded-2xl border border-honey-gold/10">
            <Leaf className="w-10 h-10 text-honey-gold mb-6" />
            <h3 className="text-xl font-bold mb-4">絕無人工添加</h3>
            <p className="text-gray-500 leading-relaxed">
              保證不添加任何人工色素、防腐劑或人工香料。您所嚐到的每一口，皆是紐西蘭山區麥蘆卡花粉的原始風味。
            </p>
          </div>
          <div className="flex-1 bg-honey-cream/30 p-10 rounded-2xl border border-honey-gold/10">
            <Microscope className="w-10 h-10 text-honey-gold mb-6" />
            <h3 className="text-xl font-bold mb-4">獨立批次檢驗</h3>
            <p className="text-gray-500 leading-relaxed">
              每一批蜂蜜皆送往紐西蘭獨立第三方實驗室進行 MGO 與 Leptosperin 檢驗，確保每一罐梨來蜂蜜都符合 UMF 官網規範。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualityTrust;
