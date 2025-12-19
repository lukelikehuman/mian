
import React from 'react';
import { Check } from 'lucide-react';

const GradingGuide: React.FC = () => {
  const grades = [
    {
      level: "UMF 5+",
      mgo: "MGO 83+",
      title: "日常保健",
      target: "維持活力與日常調理",
      features: ["每日早晨飲用", "調整體質", "天然能量補給", "清甜口感"],
      color: "border-gray-200"
    },
    {
      level: "UMF 10+",
      mgo: "MGO 263+",
      title: "加強守護",
      target: "換季與呼吸道健康",
      features: ["維持消化道機能", "滋補強身", "換季必備首選", "濃郁且具藥理感"],
      color: "border-honey-gold shadow-2xl scale-105",
      highlight: true
    },
    {
      level: "UMF 15+",
      mgo: "MGO 514+",
      title: "極致修復",
      target: "高壓族群或特殊需求",
      features: ["提供最高等級防護", "天然修復能量", "針對重度疲勞", "深沉飽滿香氣"],
      color: "border-gray-200"
    }
  ];

  return (
    <section className="py-24 bg-honey-cream/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-honey-dark">找到最適合您的守護等級</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">根據不同生活需求，我們提供精確的活性分級導引。</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {grades.map((grade, index) => (
            <div key={index} className={`bg-white rounded-3xl p-10 border-2 transition-all duration-500 relative flex flex-col ${grade.color}`}>
              {grade.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-honey-gold text-white px-6 py-1 rounded-full text-sm font-bold">
                  最受歡迎推薦
                </div>
              )}
              <div className="mb-8">
                <span className="text-4xl font-serif font-bold text-honey-gold block mb-2">{grade.level}</span>
                <span className="text-gray-400 font-medium">{grade.mgo}</span>
              </div>
              
              <h3 className="text-2xl font-bold text-honey-dark mb-4">{grade.title}</h3>
              <p className="text-gray-500 mb-8 font-medium">{grade.target}</p>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {grade.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-honey-gold" />
                    {f}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold transition-all ${grade.highlight ? 'bg-honey-dark text-white hover:bg-black' : 'bg-honey-cream text-honey-dark hover:bg-honey-gold hover:text-white'}`}>
                了解更多細節
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GradingGuide;
