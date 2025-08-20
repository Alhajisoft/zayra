import React from "react";

const HeroSection = () => {
  return (
    <section
      className="relative min-h-screen  bg-cover bg-center flex items-center"
      style={{
        backgroundImage: "url('/bgimg.png')", // Replace with your image path
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
              FIND CLOTHES
              <br />
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                THAT MATCHES
              </span>
              <br />
              YOUR STYLE
            </h1>

            <p className="text-gray-700 text-lg sm:text-xl max-w-lg leading-relaxed">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your style.
            </p>

            <button className="bg-black text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Shop Now
            </button>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <Stat number="200+" label="International Brands" />
              <Stat number="2,000+" label="High-Quality Products" />
              <Stat number="30,000+" label="Happy Customers" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Stat = ({ number, label }: { number: string; label: string }) => (
  <div className="text-center lg:text-left">
    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
      {number}
    </div>
    <div className="text-sm sm:text-base text-gray-600">{label}</div>
  </div>
);

export default HeroSection;
