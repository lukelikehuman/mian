
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    { url: "https://images.unsplash.com/photo-1542332213-31f87348057f?auto=format&fit=crop&q=80&w=800", span: "md:col-span-2 md:row-span-2" },
    { url: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=800", span: "" },
    { url: "https://images.unsplash.com/photo-1518005020251-58296d80ca6a?auto=format&fit=crop&q=80&w=800", span: "" },
    { url: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&q=80&w=1200", span: "md:col-span-3" }
  ];

  return (
    <section className="py-24 bg-hiking-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl mb-4">登高氛圍</h2>
          <div className="w-12 h-1 bg-hiking-brown mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {images.map((img, i) => (
            <div key={i} className={`overflow-hidden rounded-lg shadow-lg group ${img.span}`}>
              <img 
                src={img.url} 
                alt="Hiking Vibe" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
