"use client";
import React from "react";
import Marquee from "react-fast-marquee";

const Brands = () => {
  const brands = [
    { name: "Versace", src: "/versace.png" },
    { name: "Zara", src: "/zara.png" },
    { name: "Gucci", src: "/gucci.png" },
    { name: "Prada", src: "/prada.png" },
    { name: "Calvin", src: "/calvin.png" },
  ];

  return (
    <section className="bg-black py-8">
      <div className="max-w-7xl mx-auto px-4">
        <Marquee
          gradient={false} // remove fade effect
          speed={50} // scrolling speed
          pauseOnHover={true} // pause when user hovers
          loop={0} // infinite loop
        >
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="relative w-32 h-12 flex items-center justify-center grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500 ease-in-out mx-12"
            >
              <img
                src={brand.src}
                alt={brand.name}
                className="object-contain h-full"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Brands;
