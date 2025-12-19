
import React from 'react';
import { ChefHat, Truck, ClipboardList, Map, ShieldCheck } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <ChefHat className="w-10 h-10" />,
      title: "登山野營外燴",
      desc: "將星級美味帶進深山。我們提供高品質的野營餐食設計與現場烹飪服務，讓您在巔峰之處也能享受熱騰騰的奢華饗宴。"
    },
    {
      icon: <Truck className="w-10 h-10" />,
      title: "林道接駁車",
      desc: "專業四輪驅動車隊，熟悉各大山區林道路況。提供安全、準時的登山口接駁服務，讓您輕鬆開啟旅程，無後顧之憂。"
    },
    {
      icon: <ClipboardList className="w-10 h-10" />,
      title: "行政抽籤代辦",
      desc: "省去繁雜的入園、入山申請程序。我們代辦各熱門登山步道抽籤與申請流程，大幅提升您的成行機率。"
    },
    {
      icon: <Map className="w-10 h-10" />,
      title: "登山行程規劃顧問",
      desc: "根據您的體能與偏好，提供專業的路線建議、裝備清單諮詢與風險評估，打造最適合您的探險藍圖。"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl mb-6">專業登山服務</h2>
          <div className="w-16 h-1 bg-hiking-brown mx-auto mb-6"></div>
          <p className="text-hiking-dark/60 text-lg max-w-2xl mx-auto">從廚房到山林，我們提供一站式的登山解決方案</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {services.map((item, index) => (
            <div key={index} className="flex flex-col p-8 rounded-xl border border-hiking-sand/30 hover:border-hiking-green transition-all duration-300 hover:shadow-xl bg-hiking-cream/20">
              <div className="text-hiking-green mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-hiking-dark">{item.title}</h3>
              <p className="text-hiking-dark/70 leading-relaxed text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
