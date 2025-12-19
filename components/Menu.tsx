
import React from 'react';
import { Flame, Utensils, Coffee } from 'lucide-react';

const Menu: React.FC = () => {
  const items = [
    {
      icon: <Flame className="w-6 h-6" />,
      title: "山脈盛宴套餐 (Boutique Camp Dinner)",
      desc: "包含低溫熟成主廚肉類主食、高冷地產時蔬、特製山系湯品與暖心炊飯。",
      note: "適合 4 人以上團體預約"
    },
    {
      icon: <Utensils className="w-6 h-6" />,
      title: "日出行動餐盒 (Summit Breakfast)",
      desc: "輕巧高能量設計。包含手作飯糰、自製煙燻肉片與溫熱堅果飲，伴您迎接登頂曙光。",
      note: "為體能補給而生"
    },
    {
      icon: <Coffee className="w-6 h-6" />,
      title: "林道午茶午茶 (Forest Tea Break)",
      desc: "現磨高山精品咖啡或手採茶，搭配主廚特製能量點心，在休息時刻找回平靜。",
      note: "登山行程中繼點推薦"
    }
  ];

  return (
    <section className="py-24 bg-hiking-dark text-hiking-cream overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="font-serif text-4xl md:text-6xl mb-4 text-white">野營食藝範例</h2>
            <p className="text-hiking-sand uppercase tracking-widest text-sm">Signature Camping Catering</p>
          </div>
          <div className="max-w-md text-right">
            <p className="text-hiking-cream/60">
              我們的外燴服務不侷限於菜單，更可根據您的紮營點與氣候動態客製化。
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div key={index} className="group relative bg-white/5 p-8 rounded-sm border border-white/10 hover:bg-white/10 transition-all duration-500">
              <div className="p-3 bg-hiking-green w-fit rounded-full text-white mb-8">
                {item.icon}
              </div>
              <h3 className="text-2xl font-serif mb-4 text-white">{item.title}</h3>
              <p className="text-hiking-cream/50 leading-relaxed mb-8">
                {item.desc}
              </p>
              <div className="border-t border-white/10 pt-6">
                <span className="text-hiking-sand text-sm italic">{item.note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
