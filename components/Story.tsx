
import React from 'react';

const Story: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-hiking-cream">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -z-10 -top-10 -left-10 w-64 h-64 bg-hiking-sand/30 rounded-full blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1533240332313-0db36245e4a2?auto=format&fit=crop&q=80&w=1200" 
              alt="Our Expedition" 
              className="rounded-2xl shadow-2xl transform -rotate-2 hover:rotate-0 transition duration-700"
            />
            <div className="absolute bottom-8 right-8 bg-hiking-green text-white p-6 rounded-lg shadow-xl">
              <span className="text-4xl font-serif">All-in-One</span>
              <p className="text-sm opacity-80 uppercase tracking-widest mt-2">Professional Support</p>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="font-serif text-3xl md:text-5xl mb-8 leading-tight">
              您的山林後盾，<br />從規劃到味覺。
            </h2>
            <div className="space-y-6 text-hiking-dark/70 text-lg leading-relaxed">
              <p>
                「登高廚房」不只是一個提供餐食的名字。我們深知一場完美的登山旅程，背後需要精確的後勤與對山林的敬畏。
              </p>
              <p>
                從解決繁雜的行政抽籤，到安全的林道接駁，再到抵達紮營點時那份驚喜的外燴饗宴。我們致力於將繁瑣交給我們，將純粹的群山美景留給您。我們是您在巔峰之路上，最值得信賴的專業夥伴。
              </p>
              <div className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-px bg-hiking-brown"></div>
                  <span className="font-serif italic text-hiking-brown">The Most Reliable Partner for Alpinists</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
