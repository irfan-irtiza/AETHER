import React from 'react';

export default function DressStyleBento({ onSelectStyle }) {
  const styles = [
    {
      title: "Casual",
      colSpan: "sm:col-span-4",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
      filter: "bottoms",
    },
    {
      title: "Formal",
      colSpan: "sm:col-span-8",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
      filter: "outerwear",
    },
    {
      title: "Party",
      colSpan: "sm:col-span-8",
      image: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=1200&q=80",
      filter: "accessories",
    },
    {
      title: "Gym",
      colSpan: "sm:col-span-4",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
      filter: "sneakers",
    },
  ];

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Outer Big Rounded Card Container (#F0F0F0) */}
      <div className="bg-[#F0F0F0] rounded-4xl sm:rounded-5xl p-6 sm:p-14">
        
        <h2 className="font-integral text-3xl sm:text-5xl font-black text-black text-center uppercase tracking-tight mb-8 sm:mb-14">
          BROWSE BY DRESS STYLE
        </h2>

        {/* 4 Bento Tiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5">
          {styles.map((style) => (
            <div
              key={style.title}
              onClick={() => onSelectStyle(style.filter)}
              className={`${style.colSpan} relative h-48 sm:h-72 rounded-2.5xl sm:rounded-3xl overflow-hidden bg-white cursor-pointer group shadow-sm transition-transform duration-300 hover:scale-[1.01]`}
            >
              {/* Background Photo */}
              <img
                src={style.image}
                alt={style.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Title Overlay in top left */}
              <div className="absolute top-6 left-6 z-10">
                <span className="font-integral font-black text-2xl sm:text-3xl text-black">
                  {style.title}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
