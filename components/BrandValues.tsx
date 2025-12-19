
import React from 'react';
import { Mountain, Zap, ShieldCheck } from 'lucide-react';

const BrandValues: React.FC = () => {
  const values = [
    {
      icon: <Mountain className="w-10 h-10" />,
      title: "純淨源頭",
      desc: "採集自紐西蘭最偏遠的無污染山區，僅在麥蘆卡花盛開的 2-6 週內限時採收，產量極其稀有。"
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "獨家活性",
      desc: "含有關鍵活性成分 MGO（甲基乙二醛），具備強大的天然修復力，活性表現遠超一般蜂蜜。"
    },
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: "嚴格溯源",
      desc: "從蜂巢到餐桌，每一罐蜂蜜皆附有獨立實驗室報告，可追蹤其批次數據，品質絕不妥協。"
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-3 gap-16">
          {values.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-honey-cream rounded-full flex items-center justify-center text-honey-gold mb-8 group-hover:bg-honey-gold group-hover:text-white transition-all duration-500 shadow-sm">
                {item.icon}
              </div>
              <h3 className="font-serif text-2xl mb-4 text-honey-dark font-bold">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed text-lg">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandValues;
