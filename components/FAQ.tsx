
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const faqs = [
    {
      q: "如何正確食用麥蘆卡蜂蜜以發揮最大效果？",
      a: "建議早起空腹時直接含服一茶匙（約 5-10g），讓蜂蜜與口腔黏膜接觸，效果最佳。如需加入溫水中，請確保水溫不超過 40°C，以免破壞其中的活性成分 MGO 與天然酶。"
    },
    {
      q: "麥蘆卡蜂蜜需要冷藏保存嗎？",
      a: "不需要。麥蘆卡蜂蜜穩定性極高，只需存放在室溫（25°C以下）、陰涼乾燥且避免陽光直射的地方即可。如果天氣太冷，蜂蜜出現結晶現象屬於正常物理變化，不影響品質與活性。"
    },
    {
      q: "孕婦或幼童可以食用嗎？",
      a: "一歲以下的幼兒腸道屏障未完全發育，嚴禁食用任何蜂蜜。孕婦或一歲以上兒童則可適量食用。若有特殊的身體狀況或過敏史，建議食用前諮詢專業醫師。"
    },
    {
      q: "UMF 與 MGO 這兩個數值有什麼關係？",
      a: "UMF (Unique Manuka Factor) 是全方位的品質評級，包含純度、活性與真實性；MGO 則專指其中的甲基乙二醛含量。通常 UMF 數值越高，對應的 MGO 活性也越高，具備更強的修復機能。"
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-honey-cream/20">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-honey-dark mb-4">常見問題</h2>
          <p className="text-gray-500">專業解析您對麥蘆卡蜂蜜的種種疑惑</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left hover:bg-honey-cream/10 transition duration-300"
              >
                <span className="text-lg font-bold text-honey-dark">{faq.q}</span>
                {openIndex === index ? <ChevronUp className="text-honey-gold" /> : <ChevronDown className="text-gray-300" />}
              </button>
              {openIndex === index && (
                <div className="p-8 pt-0 text-gray-600 leading-relaxed border-t border-gray-50 bg-honey-cream/5">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
